import { Request, Response } from 'express';
import { Event } from '../types/event';

let events: Event[] = [];

// 1. menampilkan data event
export const getEvents = (req: Request, res: Response) => {
    res.json(events);
};

// 2. menyimpan data event
export const createEvent = (req: Request, res: Response) => {
    const { name, date, location, description } = req.body;

    //buat validasi sederhana jika nama belum di isi
    if (!name || !date || !location || !description) {
        return res.status(500).json({ message: "Semua field harus diisi" });
    }

    // jika validasi berhasil
    const newEvent: Event = {
        id: Date.now(),
        name: name,
        date: date,
        location: location,
        description: description,
    };

    // jika sudah disusun, simpan ke array atau database
    events.push(newEvent);

    // jika data berhasil di simpan
    res.status(201).json({ message: "Event berhasil dibuat", event: newEvent });
};

// 3. menampilkan data event bedasarkan id
export const getEventById = (req: Request, res: Response) => {};

// 4. mengupdate data event bedasarkan id
export const updateEvent = (req: Request, res: Response) => {};

// 5. menghapus data event bedasarkan id
export const deleteEvent = (req: Request, res: Response) => {};