package com.example.demo.controller;

import java.io.IOException;
import java.math.BigDecimal;
import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.dto.CourseDto;
import com.example.demo.entity.Category;
import com.example.demo.entity.CourseLesson;
import com.example.demo.entity.IdClass;
import com.example.demo.entity.StudentEnrollCourse;
import com.example.demo.entity.Teacher;
import com.example.demo.service.CourseService;

import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
	
	@Autowired
	private CourseService courseService;
	
	@GetMapping("{id}/lessons")
	public List<CourseLesson> fetchAllLessons(@PathVariable("id") long courseId){
		return courseService.getAllCourseLesson(courseId);
	}
	
	@PostMapping("{id}/lessons")
	public ResponseEntity<String> addLessons(@RequestBody CourseLesson courseLesson,
			@PathVariable("id") long courseId){
		String returnString =  courseService.addLessons(courseLesson, courseId);
		return ResponseEntity.ok().body(returnString);
	}
	
	@GetMapping("/enrolled-courses")
	public List<CourseDto> findAllEnrolledCourses(Principal principal){
		return courseService.getAllEnrolledCourses(principal.getName());
	}
	
	@GetMapping
	public List<CourseDto> findAllCourses(){
		return courseService.findAllCourses();
	}
	
	public record EnrolledDto(List<Long> courseIds) {}
	
	@PostMapping("/enroll")
	public ResponseEntity<String> enrolledCourse(@RequestBody EnrolledDto enrolledDto,Principal principal){
		System.out.println("Course are ::::" + enrolledDto.courseIds);
		String returnString = courseService.enrolledCourse(enrolledDto.courseIds, principal.getName());
		
		return ResponseEntity.status(HttpStatus.CREATED).body(returnString);
	}
	
	@GetMapping("/teacher")
	public List<CourseDto> findCoursesByTeacher(Principal principal){
		return courseService.findAllCoursesByTeacherName(principal.getName());
	}

	// before service, write what is accepted, lat kan things
	@PostMapping
	public ResponseEntity<String> createCourse( // String can't be returned -> so add in response entity
			@RequestParam("title") String title, @RequestParam("description") String description,
			@RequestParam("fees") double fees, @RequestParam("category_name") String categoryName,
			@RequestParam(value = "image", required = false) MultipartFile image, Principal principal) // MultipartFile
																										// - images
																										// upload like
																										// png
			throws IOException { // requestparam - form data names // so no error if image not included(Optional)
									// -> required = false //The currently authenticated (logged-in) user -Principal
		// principal - only need name
		String teacherName = principal.getName(); // Give me the username of the logged-in user”
		String returnString = courseService.createCourse(title, description, fees, image, categoryName, teacherName);
		return ResponseEntity.status(HttpStatus.CREATED).body(returnString);

	}
	// if need more than username, Authentication auth should be used:
//  @GetMapping("/me")
//  public String me(Authentication auth) {
//      return auth.getName();
//  }
	/*
	 * Flow:
	 * 
	 * User logs in ↓ AuthenticationManager validates ↓ UserDetailsService loads
	 * user ↓ Authentication object created ↓ Stored in SecurityContextHolder ↓
	 * Spring extracts Principal for controller
	 */
}
/*
 * public class Course extends IdClass {
 * 
 * private String title; private BigDecimal fees; private String description;
 *** private int studentCount; // since the momment subscribed, auto increase
 * count
 * 
 * @Lob private byte[] image; // images / vids are stores as byte binaries //
 * json don't accept byte , needs to turn to encoded string (controller - dto)
 * 
 * @ManyToOne private Category category;
 **** 
 * @ManyToOne private Teacher teacher; // teacher will be get by logging in, not
 * needed to add. category needs to be added from outside ///
 */