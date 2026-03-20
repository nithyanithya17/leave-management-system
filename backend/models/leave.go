package models

import "time"

type Leave struct {
	ID         uint      `json:"id" gorm:"primaryKey"`
	EmployeeID uint      `json:"employee_id" gorm:"not null;index"`
	Employee   Employee  `json:"employee" gorm:"foreignKey:EmployeeID"`
	StartDate  time.Time `json:"start_date" gorm:"not null"`
	EndDate    time.Time `json:"end_date" gorm:"not null"`
	Reason     string    `json:"reason" gorm:"type:text;not null"`
	Status     string    `json:"status" gorm:"type:varchar(20);not null;default:pending"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}
