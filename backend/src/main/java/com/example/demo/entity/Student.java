package com.example.demo.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@DiscriminatorValue("STUDENT")
public class Student extends User{
	
	private String address;
	@Enumerated(EnumType.STRING)
	private StudentEducation studentEducaiton;
	
	@OneToMany(mappedBy = "student")
	private List<StudentEnrollCourse> enrollCourses = 
			new ArrayList<>();
	
	public void addEnrollCourse(StudentEnrollCourse course) {
		course.setStudent(this);
		enrollCourses.add(course);
	}
	
	public Student(String username, String password, String email, String address, StudentEducation studentEducaiton) {
		super(username, password, email);
		this.address = address;
		this.studentEducaiton = studentEducaiton;
	}
	
	
	

}
