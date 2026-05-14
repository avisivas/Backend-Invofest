import { Request, Response } from "express";
import { Category } from "../types/category";

let categories: Category[] = [];

// 1. menampilkan list category
export const getCategories = (req: Request, res: Response) => {
    res.json(categories);
};

// 2. menyimpan data category
export const createCategory = (req: Request, res: Response) => {
    const { id, name } = req.body;

    //buat validasi sederhana jika nama belum di isi
        if ( !name ) {
            return res.status(500).json({ message: "Semua field harus diisi" });
        }
    
        // jika validasi berhasil
        const newCategory: Category = {
            id: Date.now(),
            name: name,
        };
    
        // jika sudah disusun, simpan ke array atau database
        categories.push(newCategory);
    
        // jika data berhasil di simpan
        res.status(201).json({ message: "Category berhasil dibuat", category: newCategory });
};

// 3. menampilkan data category bedasarkan id
export const getCategoryById = (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const category = categories.find((cat) => cat.id === id);
    if (!category) {
        return res.status(404).json({ message: "Category tidak ditemukan" });
    }
    res.json(category);
};

// 4. mengupdate data category bedasarkan id
export const updateCategory = (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const category = categories.find((cat) => cat.id === id);
    if (!category) {
        return res.status(404).json({ message: "Category tidak ditemukan" });
    }
    const { name } = req.body;
    if (!name) {
        return res.status(500).json({ message: "Nama category harus diisi" });
    }
    category.name = name;
    res.json({ message: "Category berhasil diupdate", category });
};

// 5. menghapus data category bedasarkan id
export const deleteCategory = (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const categoryIndex = categories.findIndex((cat) => cat.id === id);
    if (categoryIndex === -1) {
        return res.status(404).json({ message: "Category tidak ditemukan" });
    }
    categories.splice(categoryIndex, 1);
    res.json({ message: "Category berhasil dihapus" });
};