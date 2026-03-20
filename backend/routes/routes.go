package routes

import (
	"leave-management-backend/controllers"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func RegisterRoutes(r *gin.Engine, db *gorm.DB) {
	employeeController := controllers.NewEmployeeController(db)
	leaveController := controllers.NewLeaveController(db)

	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	r.POST("/employees", employeeController.CreateEmployee)
	r.GET("/employees", employeeController.GetEmployees)

	r.POST("/leaves", leaveController.CreateLeave)
	r.GET("/leaves", leaveController.GetLeaves)
	r.PUT("/leaves/:id/approve", leaveController.ApproveLeave)
	r.PUT("/leaves/:id/reject", leaveController.RejectLeave)

	r.GET("/dashboard/summary", leaveController.GetDashboardSummary)
}
