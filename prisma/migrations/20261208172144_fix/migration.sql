/*
  Warnings:

  - You are about to drop the column `content` on the `Notification` table. All the data in the column will be lost.
  - You are about to drop the column `isRemoved` on the `Notification` table. All the data in the column will be lost.
  - Added the required column `contentId` to the `Notification` table without a default value. This is not possible if the table is not empty.
  - Added the required column `recieverId` to the `Notification` table without a default value. This is not possible if the table is not empty.

*/
BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[Notification] DROP CONSTRAINT [Notification_isRemoved_df]
ALTER TABLE [dbo].[Notification] DROP COLUMN [content],
[isRemoved];
ALTER TABLE [dbo].[Notification] ADD [contentId] NVARCHAR(1000) NOT NULL,
[recieverId] NVARCHAR(1000) NOT NULL;

-- AlterTable
ALTER TABLE [dbo].[User] ADD [category] NVARCHAR(1000),
[module] NVARCHAR(1000),
[studyYear] SMALLINT;

-- CreateTable
CREATE TABLE [dbo].[NotificationContent] (
    [id] NVARCHAR(1000) NOT NULL,
    [sendedAt] DATETIME2 NOT NULL CONSTRAINT [NotificationContent_sendedAt_df] DEFAULT CURRENT_TIMESTAMP,
    [content] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [NotificationContent_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[File] (
    [id] NVARCHAR(1000) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [File_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [name] NVARCHAR(1000) NOT NULL,
    [path] NVARCHAR(1000) NOT NULL,
    [teacherId] NVARCHAR(1000) NOT NULL,
    [nature] NVARCHAR(1000) NOT NULL,
    [studyYear] INT NOT NULL,
    [categories] NVARCHAR(1000) NOT NULL,
    [module] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [File_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [File_path_key] UNIQUE NONCLUSTERED ([path])
);

-- CreateTable
CREATE TABLE [dbo].[ChatGroup] (
    [id] NVARCHAR(1000) NOT NULL,
    [password] NVARCHAR(1000) NOT NULL,
    [name] NVARCHAR(1000) NOT NULL,
    [creatorId] NVARCHAR(1000) NOT NULL,
    [studyYear] SMALLINT NOT NULL,
    [category] NVARCHAR(1000) NOT NULL,
    [module] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [ChatGroup_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Message] (
    [id] NVARCHAR(1000) NOT NULL,
    [content] NVARCHAR(1000) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Message_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [groupId] NVARCHAR(1000) NOT NULL,
    [senderId] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Message_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[Notification] ADD CONSTRAINT [Notification_contentId_fkey] FOREIGN KEY ([contentId]) REFERENCES [dbo].[NotificationContent]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Notification] ADD CONSTRAINT [Notification_recieverId_fkey] FOREIGN KEY ([recieverId]) REFERENCES [dbo].[User]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[File] ADD CONSTRAINT [File_teacherId_fkey] FOREIGN KEY ([teacherId]) REFERENCES [dbo].[User]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[ChatGroup] ADD CONSTRAINT [ChatGroup_creatorId_fkey] FOREIGN KEY ([creatorId]) REFERENCES [dbo].[User]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Message] ADD CONSTRAINT [Message_groupId_fkey] FOREIGN KEY ([groupId]) REFERENCES [dbo].[ChatGroup]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
