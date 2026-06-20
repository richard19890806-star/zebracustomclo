import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: "hermes",
  password: process.env.DB_PASSWORD || "Hermes2025!",
  database: "zebracustomclo",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      companyName,
      email,
      whatsapp,
      country,
      productType,
      quantity,
      printingMethod,
      industry,
      needByDate,
      notes,
      logoUrl,
    } = body;

    // Validate required fields
    if (!name || !companyName || !email || !whatsapp || !productType || !quantity) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Connect to MySQL
    const connection = await mysql.createConnection(dbConfig);

    // Insert quote into database
    const [result] = await connection.execute(
      `INSERT INTO quotes (
        name, company_name, email, whatsapp, country,
        product_type, quantity, printing_method, industry,
        need_by_date, notes, logo_url,
        status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', NOW())`,
      [
        name,
        companyName,
        email,
        whatsapp,
        country,
        productType,
        quantity,
        printingMethod || null,
        industry || null,
        needByDate || null,
        notes || null,
        logoUrl || null,
      ]
    );

    await connection.end();

    // TODO: Send WhatsApp/WeChat notification
    // TODO: Send confirmation email

    return NextResponse.json({
      success: true,
      quoteId: (result as any).insertId,
      message: "Quote request submitted successfully",
    });
  } catch (error) {
    console.error("Quote submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit quote request" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      "SELECT * FROM quotes ORDER BY created_at DESC LIMIT 100"
    );
    
    await connection.end();

    return NextResponse.json({ quotes: rows });
  } catch (error) {
    console.error("Failed to fetch quotes:", error);
    return NextResponse.json(
      { error: "Failed to fetch quotes" },
      { status: 500 }
    );
  }
}
