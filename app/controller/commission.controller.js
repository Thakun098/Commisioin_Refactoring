exports.commission_calculate = (req, res) => {
    const { stocks, locks, barrels } = req.body;

    try {
        // ตรวจสอบว่ามีค่าครบถ้วน
        if (locks === undefined || stocks === undefined || barrels === undefined) {
            return res.status(400).json({
                success: false,
                message: "กรุณากรอกข้อมูล locks, stocks และ barrels"
            });
        }

        // แปลงเป็นตัวเลข
        const locksNum = Number(locks);
        const stocksNum = Number(stocks);
        const barrelsNum = Number(barrels);

        // ตรวจสอบว่าเป็นตัวเลขที่ถูกต้อง
        if (isNaN(locksNum) || isNaN(stocksNum) || isNaN(barrelsNum)) {
            return res.status(400).json({
                success: false,
                message: "ข้อมูลต้องเป็นตัวเลขเท่านั้น"
            });
        }

        // ตรวจสอบช่วงของค่า
        if (locksNum < 1 || locksNum > 70) {
            return res.status(400).json({
                success: false,
                message: "locks ต้องอยู่ในช่วง 1-70"
            });
        }

        if (stocksNum < 1 || stocksNum > 80) {
            return res.status(400).json({
                success: false,
                message: "stocks ต้องอยู่ในช่วง 1-80"
            });
        }

        if (barrelsNum < 1 || barrelsNum > 90) {
            return res.status(400).json({
                success: false,
                message: "barrels ต้องอยู่ในช่วง 1-90"
            });
        }

        // คำนวณยอดขาย
        const sales = (45 * locksNum) + (30 * stocksNum) + (25 * barrelsNum);

        // คำนวณคอมมิชชั่น
        let commission = 0;

        if (sales <= 1000) {
            // 10% ของยอดขาย
            commission = sales * 0.10;
        } else if (sales <= 1800) {
            // 10% ของ $1,000 แรก + 15% ของส่วนที่เกิน $1,000
            commission = (1000 * 0.10) + ((sales - 1000) * 0.15);
        } else {
            // 10% ของ $1,000 แรก + 15% ของ $800 ถัดไป + 20% ของส่วนที่เกิน $1,800
            commission = (1000 * 0.10) + (800 * 0.15) + ((sales - 1800) * 0.20);
        }

        // ส่งผลลัพธ์กลับ
        return res.status(200).json({
            success: true,
            data: {
                locks: locksNum,
                stocks: stocksNum,
                barrels: barrelsNum,
                sales: sales.toFixed(2),
                commission: commission.toFixed(2)
            }
        });

    } catch (error) {
        console.error("Error calculating commission:", error);
        return res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในการคำนวณ",
            error: error.message
        });
    }
}