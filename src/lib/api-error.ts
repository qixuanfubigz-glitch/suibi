export function storageErrorMessage(error: unknown): string {
  const msg = error instanceof Error ? error.message : String(error);
  const onServerless =
    process.env.VERCEL === "1" ||
    process.env.AWS_LAMBDA_FUNCTION_NAME !== undefined;

  if (
    onServerless &&
    !process.env.TURSO_DATABASE_URL &&
    !process.env.DATABASE_URL?.startsWith("libsql://")
  ) {
    return (
      "线上环境需要配置数据库。请在部署平台设置 TURSO_DATABASE_URL 和 TURSO_AUTH_TOKEN（推荐 Turso 免费库），然后重新部署。"
    );
  }

  if (msg.includes("ENOENT") || msg.includes("read-only")) {
    return "无法写入数据目录，请配置 Turso 数据库环境变量。";
  }

  return msg || "服务器错误";
}
