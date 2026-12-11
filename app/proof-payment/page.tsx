import React from "react";
import type { Metadata } from "next";
import Layout from "@/component/layout/Layout";
import BreadcrumbSection from "@/component/breadcrumb/BreadcrumbSection";
import ProofPaymentSection from "@/component/authentication/ProofPaymentSection";

export const metadata: Metadata = {
  title: "SMP Islam Modern AlFakhir | Proof of Payment",
  description: "Developed by Feri",
  alternates: { canonical: "/proof-payment" },
  robots: { index: false, follow: false },
};
const page = ({ searchParams }: { searchParams: { no?: string } }) => {
  const nomor = /^\d{1,8}$/.test(searchParams.no ?? "") ? searchParams.no : "";
  return (
    <Layout>
      <BreadcrumbSection title="Proof Of Payment" header="Proof of payment" />
      <ProofPaymentSection nomor={nomor} />
    </Layout>
  );
};

export default page;
