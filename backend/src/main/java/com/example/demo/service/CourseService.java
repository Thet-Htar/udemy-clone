package com.example.demo.service;

import java.io.IOException;
import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.dao.CategoryDao;
import com.example.demo.dao.CouseDao;
import com.example.demo.dao.SiteOwnerDao;
import com.example.demo.dao.StudentDao;
import com.example.demo.dao.StudentEnrolledCourseDao;
import com.example.demo.dao.TeacherDao;
import com.example.demo.dto.CourseDto;
import com.example.demo.entity.Category;
import com.example.demo.entity.Course;
import com.example.demo.entity.CourseLesson;
import com.example.demo.entity.SiteOwner;
import com.example.demo.entity.Student;
import com.example.demo.entity.StudentEnrollCourse;
import com.example.demo.entity.Teacher;
import com.example.demo.exception.AlreadyEnrolledCourseException;
import com.example.demo.exception.StudentNotFoundException;
import com.example.demo.exception.TeacherNotFoundException;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CourseService {

	private final CouseDao courseDao;
	private final CategoryDao categoryDao;
	private final TeacherDao teacherDao;
	private final StudentDao studentDao;
	private final StudentEnrolledCourseDao studentEnrollCourseDao;
	private final SiteOwnerDao siteOwnerDao;
	
	public List<CourseLesson> findAllCoursesLessonsByCourse(long courseId){
		return getCourse(courseId).getCourseLessons();
	}
	
	public List<CourseLesson> getAllCourseLesson(@PathVariable("id") long courseId){
		System.out.println("courses" + getCourse(courseId).getCourseLessons());
		return getCourse(courseId).getCourseLessons();
	}


	private String generateOrder(String username) {
		SecureRandom random = new SecureRandom();
		int code = random.nextInt(100000) + 100000; // i.e exclude and always 6 digits ,1-99999 + 100000 ==> 100000 to
													// 199999
		StringBuilder sb = new StringBuilder();
		sb.append(username.toUpperCase()).append(code);
		return sb.toString();
	}

	// if we put int as a datatype ,it will throw an error
	/*
	 * int i = 3;change to primitve to wrapper class Long l = i; //i change to
	 * Integer so it becomes Long = Integer we can't put like this polymorphism
	 * error cuz they are the child of Numbers
	 */

	private Course getCourse(long id) {
		return courseDao.findById(id).get();
	}
	
	public List<CourseDto> getAllEnrolledCourses(String username){
		return studentEnrollCourseDao.findCoursesByLoggedInUserName(username);
	}
	
	public String addLessons(CourseLesson courseLesson,Long courseId) {
		Course course = getCourse(courseId);
		course.addCourseLesson(courseLesson);
		courseDao.saveAndFlush(course);
		return "%s successfully added!".formatted(courseLesson.lessonName());
	}

	@Transactional
	public String enrolledCourse(List<Long> courseIds, String studentName) {
		Student student = findStudentByUsername(studentName);
		String orderId = generateOrder(studentName);
		for (Long courseId : courseIds) {
			Optional<StudentEnrollCourse> existing = studentEnrollCourseDao.testAlreadyEnrolledCourse(studentName, courseId);
			if (existing.isPresent()) {
			    throw new AlreadyEnrolledCourseException(studentName, courseId);
			}
					//.orElseThrow(() -> new AlreadyEnrolledCourseException(studentName, courseId));
			Course course = getCourse(courseId);
			course.setStudentCount(course.getStudentCount() + 1);
			StudentEnrollCourse studentEnrollCourse = new StudentEnrollCourse(orderId, LocalDate.now(), 0);// transistent
																											// stage

			student.addEnrollCourse(studentEnrollCourse);
			course.addEnrollStudentCourse(studentEnrollCourse);
			studentEnrollCourseDao.save(studentEnrollCourse);

			SiteOwner siteOwner = getSiteOwner();
			Teacher teacher = course.getTeacher();
			double tenPercent = course.getFees().doubleValue() * 0.1;
			double nintyPercent = course.getFees().doubleValue() * 0.9;
			teacher.setNetWorth(teacher.getNetWorth().add(BigDecimal.valueOf(nintyPercent)));
			siteOwner.setPlatformShare(siteOwner.getPlatformShare().add(BigDecimal.valueOf(tenPercent)));
		}

		return "%s enrolled successfully with id:%s".formatted(studentName, orderId);

	}

	private SiteOwner getSiteOwner() {
		return siteOwnerDao.findById(3L).get();
	}

	// error --> retry,replace,rethrow
	private Student findStudentByUsername(String username) {
		return studentDao.findByUsername(username).orElseThrow(StudentNotFoundException::new);
	}

	public List<CourseDto> findAllCourses() {
		return courseDao.findAllCourses();
	}

	@Transactional
	public String createCourse(String title, String description, double fees, MultipartFile image, String categoryName,
			String teacherName) throws IOException {
		Category category = getCategoryByName(categoryName);
		Teacher teacher = getTeacherByName(teacherName);
		Course course = new Course();
		course.setFees(BigDecimal.valueOf(fees));
		course.setTitle(title);
		course.setDescription(description);
		if (image != null) {
			course.setImage(image.getBytes());
		}
		teacher.addCourse(course);//
		category = categoryDao.save(category);// to handle not existing , a new one
		category.addCourse(course);
		courseDao.save(course);
		return "%s course successfully created".formatted(title);
	}

	private Teacher getTeacherByName(String teacherName) {
		return teacherDao.findByUsername(teacherName).orElseThrow(TeacherNotFoundException::new);

	}

	public List<CourseDto> findAllCoursesByTeacherName(String username) {
		return courseDao.findAllCoursesByTeacherName(username);
	}

	private Category getCategoryByName(String categoryName) {
		return categoryDao.findByCategoryName(categoryName).orElseGet(() -> {
			Category category = new Category();
			category.setCategoryName(categoryName);
			return category;
		});
	}

}
