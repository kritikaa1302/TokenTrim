
import type { Metadata } from "next";
import ReportClient from "./ReportClient";

type Props = {
  params: Promise<{ shareId: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { shareId } = await params;

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  return {
    title: "TokenTrim | AI Cost Optimization Report",
    description:
      "View AI workload cost analysis, model recommendations and estimated savings.",
    openGraph: {
      title: "TokenTrim — AI Cost Optimization Report",
      description:
        "Explore AI model cost comparisons and potential savings.",
      url: `${baseUrl}/report/${shareId}`,
      siteName: "TokenTrim",
      type: "website",
      images: [
        {
          url: `${baseUrl}/og?shareId=${shareId}`,
          width: 1200,
          height: 630,
          alt: "TokenTrim AI Cost Optimization Report",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "TokenTrim — AI Cost Optimization Report",
      description: "Explore your AI cost optimization results.",
    },
  };
}

export default async function ReportPage({ params }: Props) {
  const { shareId } = await params;

  return <ReportClient shareId={shareId} />;
}
