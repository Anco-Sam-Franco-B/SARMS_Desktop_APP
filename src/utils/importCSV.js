
import Papa from "papaparse";

export function importStudentsFromCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),

      complete: (results) => {
        if (results.errors.length > 0) {
          reject(results.errors);
          return;
        }

        resolve(results.data);
      },

      error: (error) => reject(error),
    });
  });
}
