document.getElementById('generateBtn').addEventListener('click', () => {
    const linkInput = document.getElementById('linkInput').value;
    if (!linkInput) {
        alert("Silakan tempelkan link terlebih dahulu.");
        return;
    }

    const links = linkInput.split('\n').map(link => link.trim()).filter(link => link.length > 0);
    const today = new Date();
    const formattedDate = `${today.getDate()} ${getMonthName(today.getMonth())} ${today.getFullYear()}`;
    
    const groups = {
        'Link Produk Website': [],
        'Link Produk Tokopedia': [],
        'Link Produk Facebook Marketplace': [],
        'Link Produk Indotrading': [],
        'Link Produk E-Katalog': [],
        'Link Produk Shopee': [],
        'Link Konten Instagram': [],
        'Link Konten TikTok': [],
        'Link Lainnya': []
    };

    links.forEach(link => {
        if (link.includes('felicom.bigproduct') || link.includes('felicom.biz') || link.includes('indostrading.com')) {
            groups['Link Produk Website'].push(link);
        } else if (link.includes('tokopedia.com')) {
            groups['Link Produk Tokopedia'].push(link);
        } else if (link.includes('facebook.com')) {
            groups['Link Produk Facebook Marketplace'].push(link);
        } else if (link.includes('indotrading.com')) {
            groups['Link Produk Indotrading'].push(link);
        } else if (link.includes('katalog.inaproc.id')) {
            groups['Link Produk E-Katalog'].push(link);
        } else if (link.includes('shopee.co.id')) {
            groups['Link Produk Shopee'].push(link);
        } else if (link.includes('instagram.com')) {
            groups['Link Konten Instagram'].push(link);
        } else if (link.includes('tiktok.com')) {
            groups['Link Konten TikTok'].push(link);
        } else {
            groups['Link Lainnya'].push(link);
        }
    });

    let reportText = `Laporan Harian\nTanggal: ${formattedDate}\n\nProgress hari ini:\n\n`;

    for (const groupName in groups) {
        if (groups[groupName].length > 0) {
            reportText += `${groupName}:\n`;
            groups[groupName].forEach((link, index) => {
                reportText += `${index + 1}. ${link}\n`;
            });
            reportText += `\n`;
        }
    }
    // Bagian unduhan langsung
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan Harian - ${formattedDate}.txt`;
    
    document.body.appendChild(a);
    a.click();
    
    // Membersihkan URL setelah unduhan dimulai
    setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, 0);
});

function getMonthName(monthIndex) {
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    return monthNames[monthIndex];
}