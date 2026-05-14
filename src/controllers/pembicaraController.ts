import { Request, Response } from "express";
import { Pembicara } from "../types/pembicara";

let pembicara: Pembicara[] = [];

// 1. menampilkan data pembicara
export const getPembicara = (req: Request, res: Response) => {
    res.json(pembicara);
}
// 2. menyimpan data pembicara
export const createPembicara = (req: Request, res: Response) => {
    const { name, role, foto } = req.body;

    //buat validasi sederhana jika nama belum di isi
    if (!name || !role || !foto) {
        return res.status(500).json({ message: "Semua field harus diisi" });
    }

    // jika validasi berhasil
    const newPembicara: Pembicara = {
        id: Date.now(),
        name: name,
        role: role,
        foto: foto,
    };

    // jika sudah disusun, simpan ke array atau database
    pembicara.push(newPembicara);
    res.status(201).json({ message: "Pembicara berhasil ditambahkan", data: newPembicara });
};
// 3. menampilkan data pembicara berdasarkan id
// 4. mengupdate data pembicara berdasarkan id
// 5. menghapus data pembicara berdasarkan id