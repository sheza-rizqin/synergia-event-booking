const express = require('express');
const app = express();

app.use(express.json());

let bookings = [];
let bookingId = 1; 

app.get('/api/bookings', (req, res) => {
    res.json(bookings);
});

app.post('/api/bookings', (req, res) => {
    const { name, email, phone } = req.body;

    if(!name || !email || !phone) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newBooking = {
        id: bookingId++,
        name,
        email,
        phone
    };

    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

app.get('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const booking = bookings.find(b => b.id === id);

    if(!booking) return res.status(404).json({ message: "Booking not found" });

    res.json(booking);
});

app.put('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const booking = bookings.find(b => b.id === id);

    if(!booking) return res.status(404).json({ message: "Booking not found" });

    const { name, email, phone } = req.body;

    if(name) booking.name = name;
    if(email) booking.email = email;
    if(phone) booking.phone = phone;

    res.json(booking);
});

app.delete('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = bookings.findIndex(b => b.id === id);

    if(index === -1) return res.status(404).json({ message: "Booking not found" });

    const deletedBooking = bookings.splice(index, 1);
    res.json({ message: "Booking cancelled", deletedBooking: deletedBooking[0] });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
