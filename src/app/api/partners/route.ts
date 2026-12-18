import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const COMMISSION_RATE = 0.3;

export async function GET() {
  await connection();
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({
        authenticated: false,
        commissionRatePercent: Math.round(COMMISSION_RATE * 100),
      });
    }

    const [clicksCount, referredUsers] = await Promise.all([
      prisma.siteVisit.count({
        where: { refUserId: user.id },
      }),
      prisma.user.findMany({
        where: { referredById: user.id },
        select: {
          id: true,
          name: true,
          createdAt: true,
          paymentOrders: {
            where: { status: "PAID" },
            select: {
              id: true,
              amountSubunits: true,
              currency: true,
              packId: true,
              createdAt: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
    ]);

    let grossInr = 0;
    let grossUsd = 0;
    let paidOrdersCount = 0;

    for (const refUser of referredUsers) {
      for (const order of refUser.paymentOrders) {
        paidOrdersCount += 1;
        if (order.currency === "INR") {
          grossInr += order.amountSubunits / 100;
        } else if (order.currency === "USD") {
          grossUsd += order.amountSubunits / 100;
        } else {
          // Approximate non-INR/non-USD into USD for simple partner readout
          grossUsd += 1.49;
        }
      }
    }

    return NextResponse.json({
      authenticated: true,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      commissionRatePercent: Math.round(COMMISSION_RATE * 100),
      stats: {
        clicksCount,
        signupsCount: referredUsers.length,
        paidOrdersCount,
        bonusCreditsEarned: (user.referralBonusCount || 0) * 10,
        grossInr: Math.round(grossInr * 100) / 100,
        grossUsd: Math.round(grossUsd * 100) / 100,
        commissionInr: Math.round(grossInr * COMMISSION_RATE * 100) / 100,
        commissionUsd: Math.round(grossUsd * COMMISSION_RATE * 100) / 100,
      },
    });
  } catch (error) {
    console.error("Partners GET error:", error);
    return NextResponse.json(
      { error: "Failed to load partner metrics" },
      { status: 500 }
    );
  }
}
