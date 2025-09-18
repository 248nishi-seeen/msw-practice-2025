// pages/excel.tsx
import React, { useState } from "react";
import * as XLSX from "xlsx";
import { z } from "zod";
import { Box, Typography, Input, List, ListItem } from "@mui/material";

const schema = z.object({
  name: z.string().min(1, "名前は必須です"),
  age: z.number().min(0, "年齢は0歳以上"),
  email: z.string().email("メール形式が不正です"),
  address: z.object({
    city: z.string().min(1, "市区町村は必須です"),
    zip: z.string().min(1, "郵便番号は必須です"),
  }),
  tags: z.array(z.string()).optional(),
});

type RowData = z.infer<typeof schema>;

const ExcelUploadPage = () => {
  const [errors, setErrors] = useState<string[]>([]);

  const convertRow = (row: any): RowData => {
    return {
      name: row["name"] || "",
      age: Number(row["age"]),
      email: row["email"] || "",
      address: {
        city: row["address.city"] || "",
        zip: row["address.zip"] || "",
      },
      tags: Array.isArray(row["tags"])
        ? row["tags"]
        : JSON.parse(row["tags"] || "[]"),
    };
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);

    const errorList: string[] = [];

    jsonData.forEach((row: any, i) => {
      const parsed = schema.safeParse(convertRow(row));
      if (!parsed.success) {
        parsed.error.errors.forEach((err) => {
          errorList.push(`${i + 2}行目: ${err.message}`);
        });
      }
    });

    setErrors(errorList);
  };

  return (
    <Box p={4}>
      <Typography variant="h5" mb={2}>
        Excel 読み込み & バリデーション
      </Typography>
      <Input type="file" onChange={handleFileUpload} />
      {errors.length > 0 && (
        <Box mt={4}>
          <Typography variant="h6" color="error">
            エラー一覧:
          </Typography>
          <List>
            {errors.map((err, idx) => (
              <ListItem key={idx} sx={{ color: "error.main" }}>
                {err}
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
};

export default ExcelUploadPage;
