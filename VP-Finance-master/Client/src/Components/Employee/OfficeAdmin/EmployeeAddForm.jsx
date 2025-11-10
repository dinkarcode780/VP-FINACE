// import React from "react";
// import { Form, Row, Col, Button } from "react-bootstrap";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { createCRE } from "../../../redux/feature/CRE/CREThunk";

// const EmployeeAddForm = () => {
//   const dispatch = useDispatch();

//   const iniatial = {
//     department: "",
//     designation: "",
//     name: "",
//     personalMobile: "",
//     OfficialMobile: "",
//     PersonalEmail: "",
//     CurrentAddress: "",
//     PermanantAddress: "",
//     Dateofjoining: "",
//     Salaryonjoining: "",
//     LocalGuardiansRelation: "",
//     GuardianName: "",
//     EmergencyNumber: "",
//     BankNameBranch: "",
//     IFSCCode: "",
//     AccountNumber: "",
//     OfficialEmail: "",
//     PasswordForlogin: "",
//   };
//   const [formData, setFormData] = useState(iniatial);

//   console.log(formData);

//   const handleSaveEmployee = async (e) => {
//     e.preventDefault();
//     try {
//       if (formData?.department == "cre") {
//         const res = dispatch(createCRE(formData));
//         console.log(res);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <Form className="p-4 border rounded bg-light" onSubmit={handleSaveEmployee}>
//       <Row>
//         <Col md={6}>
//           <Form.Group controlId="department">
//             <Form.Label>Choose Department</Form.Label>
//             <Form.Select
//               name="emp_type"
//               onChange={(e) =>
//                 setFormData((prev) => ({ ...prev, department: e.target.value }))
//               }
//             >
//               <option>--Choose Department--</option>
//               <option value="cre">CRE</option>
//               <option value="oe">OE</option>
//               <option value="emp">Telemarketer</option>
//               <option value="freelancer">Telecaller</option>
//               <option value="HR">HR</option>
//               <option value="OA">OA</option>
//             </Form.Select>
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="designation">
//             <Form.Label>Designation</Form.Label>
//             <Form.Control
//               type="text"
//               name="designation"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   designation: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="name">
//             <Form.Label>Name</Form.Label>
//             <Form.Control
//               type="text"
//               name="name"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   name: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="mobile">
//             <Form.Label>Personal Mobile</Form.Label>
//             <Form.Control
//               type="number"
//               name="mobile"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   personalMobile: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="o_mobile">
//             <Form.Label>Official Mobile</Form.Label>
//             <Form.Control
//               type="number"
//               name="o_mobile"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   OfficialMobile: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="email">
//             <Form.Label>Personal Email</Form.Label>
//             <Form.Control
//               type="email"
//               name="email"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   PersonalEmail: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="curr_addr">
//             <Form.Label>Current Address</Form.Label>
//             <Form.Control
//               type="text"
//               name="curr_addr"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   CurrentAddress: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="per_addr">
//             <Form.Label>Permanant Address</Form.Label>
//             <Form.Control
//               type="text"
//               name="per_addr"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   PermanantAddress: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="doj">
//             <Form.Label>Date of joining</Form.Label>
//             <Form.Control
//               type="text"
//               name="doj"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   Dateofjoining: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="soj">
//             <Form.Label>Salary on joining</Form.Label>
//             <Form.Control
//               type="text"
//               name="soj"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   Salaryonjoining: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="l_gard">
//             <Form.Label>Local Guardians Relation</Form.Label>
//             <Form.Control
//               type="text"
//               name="l_gard"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   LocalGuardiansRelation: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="gard_name">
//             <Form.Label>Guardian Name</Form.Label>
//             <Form.Control
//               type="text"
//               name="gard_name"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   GuardianName: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="gard_mob">
//             <Form.Label>Emergency Number</Form.Label>
//             <Form.Control
//               type="text"
//               name="gard_mob"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   EmergencyNumber: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="bank_name">
//             <Form.Label>Bank Name & Branch</Form.Label>
//             <Form.Control
//               type="text"
//               name="bank_name"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   BankNameBranch: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="ifsc_code">
//             <Form.Label>IFSC Code</Form.Label>
//             <Form.Control
//               type="text"
//               name="ifsc_code"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   IFSCCode: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="acc_number">
//             <Form.Label>Account Number</Form.Label>
//             <Form.Control
//               type="text"
//               name="acc_number"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   AccountNumber: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="username">
//             <Form.Label>Official Email</Form.Label>
//             <Form.Control
//               type="text"
//               name="username"
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   OfficialEmail: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="password">
//             <Form.Label>Password For login</Form.Label>
//             <Form.Control
//               type="text"
//               name="password"
//               placeholder="Enter ..."
//               onChange={(e) =>
//                 setFormData((prev) => ({
//                   ...prev,
//                   PasswordForlogin: e.target.value,
//                 }))
//               }
//             />
//           </Form.Group>
//         </Col>

//         <Col md={12} className="text-end mt-3">
//           <Button type="submit" style={{ backgroundColor: "#2B3A4A" }}>
//             Submit
//           </Button>
//         </Col>
//       </Row>
//     </Form>
//   );
// };

// export default EmployeeAddForm;


import React, { useState } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
// import { createEmployee } from "../../../redux/feature/Employee/employeeThunks";
import { createEmployee } from "../../../redux/feature/Employee/EmployeeThunk";

const EmployeeAddForm = () => {
  const dispatch = useDispatch();

  // 👇 Initial state matching your employee model
  const initial = {
    // Personal Details
    name: "",
    gender: "",
    dob: "",
    marriageDate: "",
    mobileNo: "",
    emailId: "",
    panNo: "",
    aadharNo: "",
    presentAddress: "",
    permanentAddress: "",
    homeTown: "",
    familyContactPerson: "",
    familyContactMobile: "",
    emergencyContactPerson: "",
    emergencyContactMobile: "",

    // Official Details
    designation: "",
    employeeCode: "",
    officeMobile: "",
    officeEmail: "",
    password: "",
    confirmPassword: "",
    allottedLoginId: "",
    allocatedWorkArea: "",
    dateOfJoining: "",
    dateOfTermination: "",
    salaryOnJoining: "",
    expenses: "",
    incentives: "",
    officeKit: "",
    offerLetter: "",
    undertaking: "",
    trackRecord: "",
    drawerKeyName: "",
    drawerKeyNumber: "",
    officeKey: "",
    allotmentDate: "",

    // Bank Details
    bankName: "",
    accountNo: "",
    ifscCode: "",
    micr: "",

    // Alerts
    onFirstJoining: "",
    onSixMonthCompletion: "",
    onTwelveMonthCompletion: "",
  };

  const [formData, setFormData] = useState(initial);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEmployee = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createEmployee(formData));
      alert("Employee added successfully!");
      setFormData(initial);
    } catch (error) {
      console.log(error);
      alert("Error adding employee");
    }
  };

  return (
    <Form className="p-4 border rounded bg-light" onSubmit={handleSaveEmployee}>
      <h4 className="mb-4">Add New Employee</h4>
      <Row>
        {/* PERSONAL DETAILS */}
        <h5>Personal Details</h5>
        {[
          { label: "Name", name: "name" },
          { label: "Gender", name: "gender" },
          { label: "Date of Birth", name: "dob", type: "date" },
          { label: "Marriage Date", name: "marriageDate", type: "date" },
          { label: "Mobile No", name: "mobileNo" },
          { label: "Email ID", name: "emailId", type: "email" },
          { label: "PAN No", name: "panNo" },
          { label: "Aadhar No", name: "aadharNo" },
          { label: "Present Address", name: "presentAddress" },
          { label: "Permanent Address", name: "permanentAddress" },
          { label: "Home Town", name: "homeTown" },
          { label: "Family Contact Person", name: "familyContactPerson" },
          { label: "Family Contact Mobile", name: "familyContactMobile" },
          { label: "Emergency Contact Person", name: "emergencyContactPerson" },
          { label: "Emergency Contact Mobile", name: "emergencyContactMobile" },
        ].map((field, i) => (
          <Col md={6} key={i}>
            <Form.Group className="mb-3">
              <Form.Label>{field.label}</Form.Label>
              <Form.Control
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        ))}

        {/* OFFICIAL DETAILS */}
        <h5 className="mt-4">Official Details</h5>
        {[
          { label: "Designation", name: "designation" },
          { label: "Employee Code", name: "employeeCode" },
          { label: "Office Mobile", name: "officeMobile" },
          { label: "Office Email", name: "officeEmail", type: "email" },
          { label: "Allotted Login ID", name: "allottedLoginId" },
          { label: "Password", name: "password", type: "password" },
          { label: "Confirm Password", name: "confirmPassword", type: "password" },
          { label: "Allocated Work Area", name: "allocatedWorkArea" },
          { label: "Date of Joining", name: "dateOfJoining", type: "date" },
          { label: "Date of Termination", name: "dateOfTermination", type: "date" },
          { label: "Salary On Joining", name: "salaryOnJoining" },
          { label: "Expenses", name: "expenses" },
          { label: "Incentives", name: "incentives" },
          { label: "Office Kit", name: "officeKit" },
          { label: "Offer Letter", name: "offerLetter" },
          { label: "Undertaking", name: "undertaking" },
          { label: "Track Record", name: "trackRecord" },
          { label: "Drawer Key Name", name: "drawerKeyName" },
          { label: "Drawer Key Number", name: "drawerKeyNumber" },
          { label: "Office Key", name: "officeKey" },
          { label: "Allotment Date", name: "allotmentDate", type: "date" },
        ].map((field, i) => (
          <Col md={6} key={`official-${i}`}>
            <Form.Group className="mb-3">
              <Form.Label>{field.label}</Form.Label>
              <Form.Control
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        ))}

        {/* BANK DETAILS */}
        <h5 className="mt-4">Bank Details</h5>
        {[
          { label: "Bank Name", name: "bankName" },
          { label: "Account Number", name: "accountNo" },
          { label: "IFSC Code", name: "ifscCode" },
          { label: "MICR", name: "micr" },
        ].map((field, i) => (
          <Col md={6} key={`bank-${i}`}>
            <Form.Group className="mb-3">
              <Form.Label>{field.label}</Form.Label>
              <Form.Control
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        ))}

        {/* ALERTS */}
        <h5 className="mt-4">Alerts / Messages</h5>
        {[
          { label: "On First Joining", name: "onFirstJoining" },
          { label: "On Six Month Completion", name: "onSixMonthCompletion" },
          { label: "On Twelve Month Completion", name: "onTwelveMonthCompletion" },
        ].map((field, i) => (
          <Col md={6} key={`alert-${i}`}>
            <Form.Group className="mb-3">
              <Form.Label>{field.label}</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>
        ))}

        <Col md={12} className="text-end mt-3">
          <Button type="submit" style={{ backgroundColor: "#2B3A4A" }}>
            Submit
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default EmployeeAddForm;
