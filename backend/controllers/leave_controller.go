package controllers

import (
	"net/http"
	"strings"
	"time"

	"leave-management-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type LeaveController struct {
	DB *gorm.DB
}

type CreateLeaveRequest struct {
	EmployeeID uint   `json:"employee_id" binding:"required"`
	StartDate  string `json:"start_date" binding:"required"`
	EndDate    string `json:"end_date" binding:"required"`
	Reason     string `json:"reason" binding:"required"`
}

type LeaveSummary struct {
	TotalEmployees int64 `json:"total_employees"`
	TotalLeaves    int64 `json:"total_leaves"`
	PendingLeaves  int64 `json:"pending_leaves"`
	ApprovedLeaves int64 `json:"approved_leaves"`
	RejectedLeaves int64 `json:"rejected_leaves"`
}

func NewLeaveController(db *gorm.DB) *LeaveController {
	return &LeaveController{DB: db}
}

func (lc *LeaveController) CreateLeave(c *gin.Context) {
	var req CreateLeaveRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid request", "details": err.Error()})
		return
	}

	var employee models.Employee
	if err := lc.DB.First(&employee, req.EmployeeID).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "employee not found"})
		return
	}

	startDate, err := time.Parse("2006-01-02", req.StartDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "start_date must use YYYY-MM-DD format"})
		return
	}

	endDate, err := time.Parse("2006-01-02", req.EndDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "end_date must use YYYY-MM-DD format"})
		return
	}

	if endDate.Before(startDate) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "end_date cannot be before start_date"})
		return
	}

	leave := models.Leave{
		EmployeeID: req.EmployeeID,
		StartDate:  startDate,
		EndDate:    endDate,
		Reason:     strings.TrimSpace(req.Reason),
		Status:     "pending",
	}

	if err := lc.DB.Create(&leave).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to create leave request"})
		return
	}

	if err := lc.DB.Preload("Employee").First(&leave, leave.ID).Error; err != nil {
		c.JSON(http.StatusCreated, leave)
		return
	}

	c.JSON(http.StatusCreated, leave)
}

func (lc *LeaveController) GetLeaves(c *gin.Context) {
	status := strings.ToLower(strings.TrimSpace(c.Query("status")))

	query := lc.DB.Preload("Employee").Order("id desc")
	if status != "" {
		if status != "pending" && status != "approved" && status != "rejected" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid status filter"})
			return
		}
		query = query.Where("status = ?", status)
	}

	var leaves []models.Leave
	if err := query.Find(&leaves).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch leave requests"})
		return
	}

	c.JSON(http.StatusOK, leaves)
}

func (lc *LeaveController) ApproveLeave(c *gin.Context) {
	lc.updateLeaveStatus(c, "approved")
}

func (lc *LeaveController) RejectLeave(c *gin.Context) {
	lc.updateLeaveStatus(c, "rejected")
}

func (lc *LeaveController) GetDashboardSummary(c *gin.Context) {
	var summary LeaveSummary

	lc.DB.Model(&models.Employee{}).Count(&summary.TotalEmployees)
	lc.DB.Model(&models.Leave{}).Count(&summary.TotalLeaves)
	lc.DB.Model(&models.Leave{}).Where("status = ?", "pending").Count(&summary.PendingLeaves)
	lc.DB.Model(&models.Leave{}).Where("status = ?", "approved").Count(&summary.ApprovedLeaves)
	lc.DB.Model(&models.Leave{}).Where("status = ?", "rejected").Count(&summary.RejectedLeaves)

	c.JSON(http.StatusOK, summary)
}

func (lc *LeaveController) updateLeaveStatus(c *gin.Context, status string) {
	id := c.Param("id")

	var leave models.Leave
	if err := lc.DB.First(&leave, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "leave request not found"})
		return
	}

	leave.Status = status
	if err := lc.DB.Save(&leave).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update leave status"})
		return
	}

	if err := lc.DB.Preload("Employee").First(&leave, leave.ID).Error; err != nil {
		c.JSON(http.StatusOK, leave)
		return
	}

	c.JSON(http.StatusOK, leave)
}
