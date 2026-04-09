--TẠO DATABASE
CREATE DATABASE HETHONGQUANLYTCMR;
GO
USE HETHONGQUANLYTCMR;
GO
-- Bảng TAIKHOAN
CREATE TABLE TAIKHOAN (
 Mataikhoan VARCHAR(20) PRIMARY KEY,
 Tendangnhap VARCHAR(50) UNIQUE NOT NULL,
 Matkhau VARCHAR(50) NOT NULL,
 Hovaten NVARCHAR(50) NOT NULL,
 Sodienthoai CHAR(15) NOT NULL,
 Vaitro VARCHAR(20) NOT NULL 
 CHECK (Vaitro IN ('Giamho','Nhanvien','Truongtram'))
);
--Bảng HOSONGUOITIEM
CREATE TABLE HOSONGUOITIEM (
 Madoituong VARCHAR(20) NOT NULL PRIMARY KEY,
 Madinhdanh VARCHAR(20),
 HovaTen NVARCHAR(50) NOT NULL,
 NgaySinh DATE NOT NULL,
 Gioitinh NVARCHAR(20) NOT NULL 
 CHECK (Gioitinh IN (N'Nam',N'Nữ',N'Không xác định')),
 Diachi NVARCHAR(100) NOT NULL,
 Dantoc NVARCHAR(50) NOT NULL,
 Mataikhoan_giamho VARCHAR(20),
 Quanhevoitre NVARCHAR(50) NOT NULL,
 Tinhtrangsuckhoecuartre NVARCHAR(50) NOT NULL,
 SomuiUVmetiem INT NOT NULL,
 DuocbaoveUVSS BIT NOT NULL,

 CONSTRAINT FK_HOSONGUOITIEM_TAIKHOAN
 FOREIGN KEY (Mataikhoan_giamho)
 REFERENCES TAIKHOAN(Mataikhoan)
);
-- Bảng DIADIEM
CREATE TABLE DIADIEM (
 ID_Diadiem INT IDENTITY(1,1) PRIMARY KEY,
 Tendiadiem NVARCHAR(50) NOT NULL,
 Diachi NVARCHAR(100) NOT NULL,
 Loaicosotiemchung NVARCHAR(100) NOT NULL,
 Sodienthoai CHAR(15) NOT NULL
);
-- Bảng VACCINE
CREATE TABLE VACCINE (
 MaVaccine VARCHAR(20) PRIMARY KEY,
 TenVaccine NVARCHAR(50) NOT NULL,
 Khangnguyen NVARCHAR(50) NOT NULL,
 Somuicantiem INT NOT NULL,
 Dotuoikhuyennghi INT NOT NULL
);
-- Bảng DANHMUCMUITIEM
CREATE TABLE DANHMUCMUITIEM (
 Mamui VARCHAR(20) PRIMARY KEY,
 Tenmui NVARCHAR(20) NOT NULL,
 MaVaccine VARCHAR(20) NOT NULL,
 Thututrongphacdo INT NOT NULL,
 Khoangcachtoithieu INT NOT NULL,

 CONSTRAINT FK_DANHMUCMUITIEM_VACCINE
 FOREIGN KEY (MaVaccine)
 REFERENCES VACCINE(MaVaccine)
);
-- Bảng LICHTIEM
CREATE TABLE LICHTIEM (
 Malichtiem VARCHAR(20) PRIMARY KEY,
 Madoituong VARCHAR(20) NOT NULL,
 Mamui VARCHAR(20) NOT NULL,
 Ngaydukien DATE NOT NULL
 CHECK (Ngaydukien >= GETDATE()),
 Trangthaitiem NVARCHAR(20) NOT NULL
 CHECK (Trangthaitiem IN (N'Chưa tiêm',N'Hoãn',N'Đã tiêm')),
 Lydohoan NVARCHAR(50),

 CONSTRAINT FK_LICHTIEM_HOSO
 FOREIGN KEY (Madoituong)
 REFERENCES HOSONGUOITIEM(Madoituong),

 CONSTRAINT FK_LICHTIEM_MUI
 FOREIGN KEY (Mamui)
 REFERENCES DANHMUCMUITIEM(Mamui)
);
--Bảng LOVACCINE
CREATE TABLE LOVACCINE (
 Malo VARCHAR(20) PRIMARY KEY,
 MaVaccine VARCHAR(20) NOT NULL,
 Solo VARCHAR(10) NOT NULL,
 Nhasanxuat NVARCHAR(20) NOT NULL,
 Ngaysanxuat DATE NOT NULL,
 Hansudung DATE NOT NULL,
 Ngaynhapkho DATETIME NOT NULL
 DEFAULT GETDATE(),
 Soluongcon INT NOT NULL
 CHECK (Soluongcon >= 0),
 Donvitinh NVARCHAR(20) NOT NULL,
 TrangthailoVaccine NVARCHAR(20) NOT NULL
 CHECK (TrangthailoVaccine IN
 (N'Bình thường',N'Thu hồi',N'Hỏng',N'Tạm khóa')),
 CONSTRAINT CK_HSD
 CHECK (Hansudung > Ngaysanxuat),
 CONSTRAINT FK_LOVACCINE_VACCINE
 FOREIGN KEY (MaVaccine)
 REFERENCES VACCINE(MaVaccine)
);
--Bảng CAPPHATVACCINE
CREATE TABLE CAPPHATVACCINE (
 Macapphat VARCHAR(20) PRIMARY KEY,
 Thangcapnhat INT NOT NULL
 CHECK (Thangcapnhat BETWEEN 1 AND 12),
 Nam INT NOT NULL
 CHECK (Nam >= 2000),
 MaVaccine VARCHAR(20) NOT NULL,
 Soluongdukien INT NOT NULL
 CHECK (Soluongdukien >= 0),
 Soluongduoccap INT NOT NULL,
 Donvitinh NVARCHAR(20) NOT NULL,
 CONSTRAINT CK_CapPhat_SoLuong
 CHECK (Soluongduoccap <= Soluongdukien),
 CONSTRAINT FK_CAPPHAT_VACCINE
 FOREIGN KEY (MaVaccine)
 REFERENCES VACCINE(MaVaccine)
);
--Bảng PHIEUTIEM
CREATE TABLE PHIEUTIEM (
 Matiem VARCHAR(20) PRIMARY KEY,
 Malichtiem VARCHAR(20) NOT NULL UNIQUE, --1 Lịch-1 phiếu,
 Malo VARCHAR(20) NOT NULL,
 Manhanvien VARCHAR(20) NOT NULL,
 ID_Diadiem INT NOT NULL,
 Ngaytiemthucte DATE NOT NULL,
 Ketquasangloc NVARCHAR(20) NOT NULL
 CHECK (Ketquasangloc IN (N'Đủ điều kiện',N'Hoãn')),
 Nhietdotruoctiem DECIMAL(4,1) NOT NULL
 CHECK (Nhietdotruoctiem BETWEEN 35 AND 42),
 Danhgiasuckhoe NVARCHAR(50) NOT NULL,

 CONSTRAINT FK_PHIEUTIEM_LICHTIEM
 FOREIGN KEY (Malichtiem) REFERENCES LICHTIEM(Malichtiem),

 CONSTRAINT FK_PHIEUTIEM_LOVACCINE
 FOREIGN KEY (Malo) REFERENCES LOVACCINE(Malo),

 CONSTRAINT FK_PHIEUTIEM_TAIKHOAN
 FOREIGN KEY (Manhanvien) REFERENCES TAIKHOAN(Mataikhoan),

 CONSTRAINT FK_PHIEUTIEM_DIADIEM
 FOREIGN KEY (ID_Diadiem) REFERENCES DIADIEM(ID_Diadiem)
);
-- Bảng DANHMUCPHANUNG
CREATE TABLE DANHMUCPHANUNG (
 Maphanung VARCHAR(20) PRIMARY KEY,
 Tenphanung NVARCHAR(20) NOT NULL,
 Mota NVARCHAR(50) NOT NULL
);
-- Bảng PHANUNGSAUTIEM
CREATE TABLE PHANUNGSAUTIEM (
 Matiem VARCHAR(20),
 Maphanung VARCHAR(20),
 Mucdo NVARCHAR(10)
 CHECK (Mucdo IN (N'Nặng',N'Nhẹ')),
 Ghichu NVARCHAR(50),

 PRIMARY KEY (Matiem,Maphanung),

 CONSTRAINT FK_PHANUNG_PHIEU
 FOREIGN KEY (Matiem) REFERENCES PHIEUTIEM(Matiem),

 CONSTRAINT FK_PHANUNG_DM
 FOREIGN KEY (Maphanung) REFERENCES DANHMUCPHANUNG(Maphanung)
); 
-- Trigger tự động điều kiện được bảo vệ uvss
GO
CREATE TRIGGER TRG_UVSS
ON HOSONGUOITIEM
AFTER INSERT, UPDATE
AS
BEGIN
UPDATE HOSONGUOITIEM
SET DuocbaoveUVSS =
CASE 
    WHEN H.SomuiUVmetiem >= 2 THEN 1
    ELSE 0
END
FROM HOSONGUOITIEM H
JOIN inserted I
ON H.Madoituong = I.Madoituong
END
-- Trigger tự động trừ số lượng vaccine
GO
CREATE TRIGGER trg_TuDongTruKho
ON PHIEUTIEM
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    -- Dùng Alias 'l' cho LOVACCINE và 'i' cho inserted
    UPDATE l
    SET l.Soluongcon = l.Soluongcon - 1
    FROM LOVACCINE l
    JOIN inserted i ON l.Malo = i.Malo
    WHERE i.Ketquasangloc = N'Đủ điều kiện';
    
    -- Kiểm tra tồn kho
    IF EXISTS (SELECT 1 FROM LOVACCINE WHERE Soluongcon < 0)
    BEGIN
        RAISERROR(N'Lỗi: Lô Vaccine đã hết số lượng tồn kho!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;
--Trigger Tự động Đổi trạng thái Lịch tiêm
GO
CREATE TRIGGER trg_CapNhatTrangThaiLich
ON PHIEUTIEM
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    -- Cập nhật 'Đã tiêm' bằng cách join bảng Lịch (lt) với inserted (i)
    UPDATE lt
    SET lt.Trangthaitiem = N'Đã tiêm'
    FROM LICHTIEM lt
    JOIN inserted i ON lt.Malichtiem = i.Malichtiem
    WHERE i.Ketquasangloc = N'Đủ điều kiện';

    -- Cập nhật 'Hoãn'
    UPDATE lt
    SET lt.Trangthaitiem = N'Hoãn',
        lt.Lydohoan = i.Danhgiasuckhoe
    FROM LICHTIEM lt
    JOIN inserted i ON lt.Malichtiem = i.Malichtiem
    WHERE i.Ketquasangloc = N'Hoãn';
END;
--Trigger Chặn Vaccine hết hạn/Hỏng
GO
CREATE TRIGGER trg_ChanVaccineLoi
ON PHIEUTIEM
FOR INSERT
AS
BEGIN
    SET NOCOUNT ON;
    -- Join i và l để kiểm tra điều kiện trước khi cho phép Insert
    IF EXISTS (
        SELECT 1 FROM inserted i
        JOIN LOVACCINE l ON i.Malo = l.Malo
        WHERE l.Hansudung < GETDATE() 
           OR l.TrangthailoVaccine IN (N'Hỏng', N'Thu hồi', N'Tạm khóa')
    )
    BEGIN
        RAISERROR(N'Lỗi: Lô Vaccine không khả dụng (Hết hạn/Hỏng/Khóa)!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;
--Trigger chặn quyền lập phiếu tiêm (Chỉ dành cho 'Nhanvien','Truongtram')
GO
CREATE TRIGGER trg_KiemTraQuyenLapPhieu
ON PHIEUTIEM
FOR INSERT
AS
BEGIN
    SET NOCOUNT ON;

    -- Kiểm tra nếu người lập phiếu (Manhanvien) không có vai trò là 'Nhanvien'
    IF EXISTS (
        SELECT 1 
        FROM inserted i
        INNER JOIN TAIKHOAN tk ON i.Manhanvien = tk.Mataikhoan
        WHERE tk.Vaitro NOT IN ('Nhanvien', 'Truongtram')
    )
    BEGIN
        -- Nếu không phải nhân viên, báo lỗi và hủy thao tác
        RAISERROR(N'Lỗi: Không được phép lập phiếu tiêm!', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;
--View danh sách tiêm chủng
GO
CREATE VIEW v_DanhSachTiemChung AS
SELECT 
    h.HovaTen AS NguoiTiem, 
    v.TenVaccine, 
    l.Solo, 
    p.Ngaytiemthucte
FROM PHIEUTIEM p
 JOIN LICHTIEM lt ON p.Malichtiem = lt.Malichtiem
 JOIN HOSONGUOITIEM h ON lt.Madoituong = h.Madoituong
 JOIN LOVACCINE l ON p.Malo = l.Malo
 JOIN VACCINE v ON l.MaVaccine = v.MaVaccine;
-- View Nhật ký tiêm chủng
GO
CREATE VIEW v_NhatKyTiemChung AS
SELECT 
    pt.Matiem,
    hs.HovaTen AS TenNguoiTiem,
    v.TenVaccine,
    dm.Tenmui,
    lo.Solo,
    tk.Hovaten AS NhanVienThucHien,
    dd.Tendiadiem,
    pt.Ngaytiemthucte,
    pt.Ketquasangloc,
    pt.Nhietdotruoctiem
FROM PHIEUTIEM pt
 JOIN LICHTIEM lt ON pt.Malichtiem = lt.Malichtiem
 JOIN HOSONGUOITIEM hs ON lt.Madoituong = hs.Madoituong
 JOIN LOVACCINE lo ON pt.Malo = lo.Malo
 JOIN VACCINE v ON lo.MaVaccine = v.MaVaccine
 JOIN DANHMUCMUITIEM dm ON lt.Mamui = dm.Mamui
 JOIN TAIKHOAN tk ON pt.Manhanvien = tk.Mataikhoan
 JOIN DIADIEM dd ON pt.ID_Diadiem = dd.ID_Diadiem;
--View Báo cáo Phản ứng sau tiêm
GO
CREATE VIEW v_BaoCaoPhanUng AS
SELECT 
    hs.HovaTen AS TenNguoiTiem,
    v.TenVaccine,
    pt.Ngaytiemthucte,
    dp.Tenphanung,
    pu.Mucdo,
    pu.Ghichu
FROM PHANUNGSAUTIEM pu
 JOIN DANHMUCPHANUNG dp ON pu.Maphanung = dp.Maphanung
 JOIN PHIEUTIEM pt ON pu.Matiem = pt.Matiem
 JOIN LICHTIEM lt ON pt.Malichtiem = lt.Malichtiem
 JOIN HOSONGUOITIEM hs ON lt.Madoituong = hs.Madoituong
 JOIN LOVACCINE lo ON pt.Malo = lo.Malo
 JOIN VACCINE v ON lo.MaVaccine = v.MaVaccine;
 -- View Thống kê số lượng tiêm theo từng loại Vắc xin
 GO
 CREATE VIEW v_ThongKeTheoLoaiVaccine AS
SELECT 
    v.TenVaccine,
    COUNT(pt.Matiem) AS TongSoMuiDaTiem,
    COUNT(DISTINCT lt.Madoituong) AS SoTreDaTiem -- Đếm số trẻ (tránh trùng nếu 1 trẻ tiêm nhiều mũi cùng loại)
FROM VACCINE v
LEFT JOIN LOVACCINE lo ON v.MaVaccine = lo.MaVaccine
LEFT JOIN PHIEUTIEM pt ON lo.Malo = pt.Malo
LEFT JOIN LICHTIEM lt ON pt.Malichtiem = lt.Malichtiem
WHERE pt.Ketquasangloc = N'Đủ điều kiện'
GROUP BY v.TenVaccine;
-- View Thống kê các trường hợp Hoãn tiêm và Lý do
GO
CREATE VIEW v_ThongKeHoanTiem AS
SELECT 
    lt.Lydohoan,
    COUNT(lt.Malichtiem) AS SoCaHoan,
    v.TenVaccine
FROM LICHTIEM lt
INNER JOIN DANHMUCMUITIEM dm ON lt.Mamui = dm.Mamui
INNER JOIN VACCINE v ON dm.MaVaccine = v.MaVaccine
WHERE lt.Trangthaitiem = N'Hoãn'
GROUP BY lt.Lydohoan, v.TenVaccine;
