package com.example.demo.entity;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Course extends IdClass {
	private String title;
	private BigDecimal fees;
	@Column(columnDefinition = "text")
	private String description;
	private int studentCount;
	//Lob means Large object 
	//Stored in database as BLOB (Binary Large Object)
	@Lob
	private byte[] image;
	
	@CollectionTable(name = "course_lessons")
	@ElementCollection(fetch = FetchType.EAGER)
	private List<CourseLesson> courseLessons = 
			new ArrayList<>();
	
	public void addCourseLesson(CourseLesson courseLesson) {
		courseLessons.add(courseLesson);
	}
	
	@ManyToOne
	private Category category;
	
	@ManyToOne
	private Teacher teacher;
	
	@OneToMany(mappedBy = "course")
	private List<StudentEnrollCourse> enrollCourses = 
			new ArrayList<>();
	
	public void addEnrollStudentCourse(StudentEnrollCourse course) {
		course.setCourse(this);
		enrollCourses.add(course);
	}
	

}
