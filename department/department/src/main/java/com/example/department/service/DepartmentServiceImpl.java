package com.example.department.service;

import com.example.department.model.Department;
import com.example.department.repository.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository repository;

    public DepartmentServiceImpl(DepartmentRepository repository) {
        this.repository = repository;
    }

    @Override
    public Department createDepartment(Department department) {
        return repository.save(department);
    }

    @Override
    public List<Department> getAllDepartments() {
        return repository.findAll();
    }

    @Override
    public Department updateDepartment(Long id, Department department) {
        Department existing = repository.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(department.getName());
            existing.setDescription(department.getDescription());
            return repository.save(existing);
        }
        return null;
    }

    @Override
    public void deleteDepartment(Long id) {
        repository.deleteById(id);
    }
}
