package com.example.demo.exception;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler{
	
	//we are handling error cuz it will be bad if our application terminate and frontend doesn't work
	//cuz we put unique in username that performs this integrity excepton
	@ExceptionHandler(value= {TeacherNotFoundException.class,DataIntegrityViolationException.class,StudentNotFoundException.class,
			AlreadyEnrolledCourseException.class})
	public ResponseEntity<Object> globalExceptionHandler(Exception exception,WebRequest request)throws Exception{
		Map<String,String> errorMap = Map.of(
				"errorMessage",exception.getMessage(),
				"errorTime",LocalDateTime.now().toString(),
				"errorStatus",HttpStatus.BAD_REQUEST.toString()
				);
				
		return handleExceptionInternal(exception,errorMap,new HttpHeaders(),HttpStatus.BAD_REQUEST,request);
	}
}
