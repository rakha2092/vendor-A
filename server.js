const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

const dataWarung = [
    {
        "kd_produk": "A001",
        "nm_brg": "Kopi Bubuk 100g",
        "hrg": "15000",        
        "ket_stok": "ada"     
    },
    {
        "kd_produk": "A002",
        "nm_brg": "Gula Pasir 1kg",
        "hrg": "13500",      
        "ket_stok": "ada"
    },
    {
        "kd_produk": "A003",
        "nm_brg": "Minyak Goreng 1L",
        "hrg": "14000",        
        "ket_stok": "habis"
    },
    {
        "kd_produk": "A004",
        "nm_brg": "Teh Celup Isi 25",
        "hrg": "8000",
        "ket_stok": "ada"
    },
    {
        "kd_produk": "A005",
        "nm_brg": "Kecap Manis 200ml",
        "hrg": "12500",
        "ket_stok": "ada"
    }
];

app.get('/', (req, res) => {
    res.send('Server Vendor A (Warung Legacy) Siap!');
});

// Endpoint Utama
app.get('/api/warung', (req, res) => {
    res.json(dataWarung);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server Vendor A jalan di port ${port}`);
});

module.exports = app;