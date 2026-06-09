-- WebCar SQL Server Schema
-- Creates database, tables, and inserts a test user

IF DB_ID(N'WebCar') IS NULL
BEGIN
    CREATE DATABASE [WebCar];
END
GO

USE [WebCar];
GO

CREATE TABLE dbo.Users (
    Id BIGINT PRIMARY KEY,
    FullName NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NULL,
    Phone NVARCHAR(50) NULL,
    Address NVARCHAR(500) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

CREATE TABLE dbo.Cars (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Make NVARCHAR(100) NULL,
    Model NVARCHAR(100) NULL,
    Year INT NULL,
    Price DECIMAL(18,2) NULL,
    ImageUrl NVARCHAR(1000) NULL
);
GO

CREATE TABLE dbo.Products (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(200) NOT NULL,
    Description NVARCHAR(1000) NULL,
    ImgUrl NVARCHAR(1000) NULL,
    Price DECIMAL(18,2) NOT NULL,
    Stock INT NOT NULL DEFAULT 0,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO

CREATE TABLE dbo.Orders (
    Id BIGINT IDENTITY(1,1) PRIMARY KEY,
    UserId BIGINT NOT NULL,
    Total DECIMAL(18,2) NOT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'pending',
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    FOREIGN KEY (UserId) REFERENCES dbo.Users(Id)
);
GO

CREATE TABLE dbo.OrderItems (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    OrderId BIGINT NOT NULL,
    ProductId INT NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(18,2) NOT NULL,
    FOREIGN KEY (OrderId) REFERENCES dbo.Orders(Id),
    FOREIGN KEY (ProductId) REFERENCES dbo.Products(Id)
);
GO

-- Insert a simple test user (Id uses Unix seconds as bigint)
INSERT INTO dbo.Users (Id, FullName, Email, Phone, Address)
VALUES (CONVERT(BIGINT, DATEDIFF(SECOND, '1970-01-01', SYSUTCDATETIME())), 'Người Dùng Test', 'test@example.com', '0123456789', 'Hà Nội');
GO
ALTER TABLE dbo.Products
ADD ImgUrl NVARCHAR(1000) NULL;
GO