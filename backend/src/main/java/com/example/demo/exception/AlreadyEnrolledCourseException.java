package com.example.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.web.server.ResponseStatusException;

public class AlreadyEnrolledCourseException extends ResponseStatusException{

	public AlreadyEnrolledCourseException(String studentName,long courseId) {
		super(HttpStatus.BAD_REQUEST,"%s already enrolled with courseid: %s".formatted(studentName,courseId));
	}

}
