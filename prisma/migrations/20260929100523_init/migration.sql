BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[User] (
    [id] NVARCHAR(1000) NOT NULL,
    [email] NVARCHAR(1000) NOT NULL,
    [password] NVARCHAR(1000) NOT NULL,
    [firstnamelatin] NVARCHAR(1000) NOT NULL,
    [familynamelatin] NVARCHAR(1000) NOT NULL,
    [firstnamearabic] NVARCHAR(1000) NOT NULL,
    [familynamearabic] NVARCHAR(1000) NOT NULL,
    [phonenumber] NVARCHAR(1000) NOT NULL,
    [borthdate] NVARCHAR(1000) NOT NULL,
    [role] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [User_pkey] PRIMARY KEY CLUSTERED ([id])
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
