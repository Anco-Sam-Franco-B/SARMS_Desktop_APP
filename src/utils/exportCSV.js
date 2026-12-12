
import Papa from "papaparse";

export function exportStudentsToCSV(students) {
  const csv = Papa.unparse(
    students.map((student) => ({
      "Student ID": student.id,
      "Full Name": student.name,
      Class: student.class,
      Gender: student.gender,
      Email: student.email || "",
    }))
  );

  // Add UTF-8 BOM for Excel compatibility
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "SRAMS-Students.csv";
  link.click();

  URL.revokeObjectURL(url);
}
