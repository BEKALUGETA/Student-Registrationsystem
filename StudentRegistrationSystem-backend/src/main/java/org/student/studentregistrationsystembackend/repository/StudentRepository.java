package org.student.studentregistrationsystembackend.repository;
import org.student.studentregistrationsystembackend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
}
