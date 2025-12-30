package com.Assignment.Assignment.controller;

import com.Assignment.Assignment.model.*;

import com.Assignment.Assignment.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;


@RestController
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;
    @Autowired
    private AuthenticationManager authenticationManager;




    @PostMapping("/addEmployee")
    public Employee addEmployee(@RequestBody Employee employee){
        System.out.println("The data is: "+employee.getAddress()
                +" "+
                employee.getNic()
                +" "+employee.getDesignation()+
                " "+employee.getGender());

        return employeeService.addEmployee(employee);
    }

    @PostMapping("/deleteEmp")
    public ResponseEntity<Void> deleteEmployee(@RequestBody Map<String,Integer> data){
        employeeService.deleteEmp(data.get("id"));
        return ResponseEntity.ok().build();
    }

    @PostMapping("/flterEmployee")
    public List<Employee> filterEmployee(@RequestBody FlterData flterData){
        System.out.println("The data that we got are"+flterData.getCode()+" "+flterData.getNic());
        return employeeService.getFltEmployee(flterData);
    }



//    @PostMapping("/register")
//    public String register(@RequestBody RegisterRequest request){
//        if(userRepo.getUserByUsername(request.getUsername())!=null){
//            throw new RuntimeException("User already exits error");
//        }
//        User user=new User();
//        user.setUsernme(request.getUsername());
//        user.setPassword(passwordEncoder.encode(request.getPassword()));
//        user.setRoleType("ADMIN");
//
//        userRepo.save(user);
//        return "Registered successfully";
//    }

    @PostMapping("/viewEmployee")
    public Employee ViewEmployee(@RequestBody Map<String,Integer> empId){
        return employeeService.findEmployeeById(empId.get("id"));
    }

    @PostMapping("employee/pdf")
    public ResponseEntity<byte[]> downloadPdf(@RequestBody Map<String,Integer> id) throws Exception {
        byte[] pdf=employeeService.generateEmployeeReport(id.get("id"));
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=Employee_"+id.get("id")+".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
    @GetMapping("/allEmployees")
    public List<Employee> getAllEmployees(){
        System.out.println("Called");

        return employeeService.findAllEmployee();
    }

    @GetMapping("/GetEmployeeCount")
    public Map<String,Long> getEmployeeCount(){
        return employeeService.getEmployeeCount();
    }

}
