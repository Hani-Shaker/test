const express = require("express");
const XLSX = require("xlsx");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const FILE_PATH = path.join(__dirname, "data.xlsx");

app.post("/export", (req, res) => {
  const newData = [req.body];

  let allData = [];

  // ✅ لو الملف موجود، نقرأ البيانات القديمة
  if (fs.existsSync(FILE_PATH)) {
    const workbook = XLSX.readFile(FILE_PATH);
    const worksheet = workbook.Sheets["Users"];
    allData = XLSX.utils.sheet_to_json(worksheet);
  }

  // ✅ نضيف البيانات الجديدة على القديمة
  allData.push(...newData);

  // ✅ نحولها مرة تانية إلى Sheet ونكتبها في نفس الملف
  const worksheet = XLSX.utils.json_to_sheet(allData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
  XLSX.writeFile(workbook, FILE_PATH);

  res.json({ message: "تم حفظ البيانات في نفس ملف Excel بنجاح ✅" });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
