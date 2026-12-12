
import * as XLSX from "xlsx";

export function exportStudentsToExcel(students) {
  const worksheet = XLSX.utils.json_to_sheet(
    students.map((student) => ({
      "Student ID": student.id,
      "Full Name": student.name,
      Class: student.class,
      Gender: student.gender,
      Email: student.email || "",
    }))
  );

  // Set column widths
  worksheet["!cols"] = [
    { wch: 15 },
    { wch: 25 },
    { wch: 15 },
    { wch: 12 },
    { wch: 30 },
  ];

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Students"
  );

  XLSX.writeFile(workbook, "SRAMS-Students.xlsx");
}
