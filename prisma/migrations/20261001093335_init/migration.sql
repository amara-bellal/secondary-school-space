/*
  Warnings:

  - You are about to drop the column `borthdate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `familynamearabic` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `familynamelatin` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `firstnamearabic` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `firstnamelatin` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `phonenumber` on the `User` table. All the data in the column will be lost.
  - Added the required column `borthDate` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `familyNameArabic` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `familyNameLatin` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstNameArabic` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstNameLatin` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phoneNumber` to the `User` table without a default value. This is not possible if the table is not empty.

*/
BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[User] DROP COLUMN [borthdate],
[familynamearabic],
[familynamelatin],
[firstnamearabic],
[firstnamelatin],
[phonenumber];
ALTER TABLE [dbo].[User] ADD [borthDate] NVARCHAR(1000) NOT NULL,
[familyNameArabic] NVARCHAR(1000) NOT NULL,
[familyNameLatin] NVARCHAR(1000) NOT NULL,
[firstNameArabic] NVARCHAR(1000) NOT NULL,
[firstNameLatin] NVARCHAR(1000) NOT NULL,
[numberAbsences] INT NOT NULL CONSTRAINT [User_numberAbsences_df] DEFAULT 0,
[phoneNumber] NVARCHAR(1000) NOT NULL;

-- CreateTable
CREATE TABLE [dbo].[Notification] (
    [id] NVARCHAR(1000) NOT NULL,
    [content] NVARCHAR(1000) NOT NULL,
    [isReaded] BIT NOT NULL CONSTRAINT [Notification_isReaded_df] DEFAULT 0,
    [isRemoved] BIT NOT NULL CONSTRAINT [Notification_isRemoved_df] DEFAULT 0,
    CONSTRAINT [Notification_pkey] PRIMARY KEY CLUSTERED ([id])
);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
