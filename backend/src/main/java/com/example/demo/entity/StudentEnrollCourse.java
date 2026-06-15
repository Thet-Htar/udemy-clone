package com.example.demo.entity;

import java.time.LocalDate;


import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class StudentEnrollCourse extends IdClass{
	
	private String orderId;

	//@DateTimeFormat
	private LocalDate orderDate;
	private int completionState;  //to show the student progress
	
	@ManyToOne
	private Course course;
	
	@ManyToOne
	private Student student;
	
	public StudentEnrollCourse(String orderId, LocalDate orderDate, int completionState) {
		super();
		this.orderId = orderId;
		this.orderDate = orderDate;
		this.completionState = completionState;
	}

}
