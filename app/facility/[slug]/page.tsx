import React from "react";
import type { Metadata } from "next";
import Layout from "@/component/layout/Layout";
import BreadcrumbSection from "@/component/breadcrumb/BreadcrumbSection";
import ErrorSection from "@/component/error/ErrorSection";
import CourseDetailSection from "@/component/courses/CourseDetailSection";
import { CourseType } from "@/types";
import { getCourse } from "@/sanity/sanity.query";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  return {
    title: "Fasilitas Kami | SMP Islam Modern Al-Fakhir",
    description: "Developed by Feri",
    alternates: { canonical: `/facility/${params.slug}` },
  };
}
const page = async ({ params }: { params: { slug: string } }) => { 
  const course: CourseType[] = await getCourse();
  const courseDesc = course.find((item) => item.slug === params.slug); // Use 'slug' here

  return (
    <Layout>
      <BreadcrumbSection header="Fasilitas Kami" title="Fasilitas Kami" />
      {courseDesc ? (
        <CourseDetailSection courseData={courseDesc} courseDataArray={course} />
      ) : (
        <ErrorSection type="fasilitas" />
      )}
    </Layout>
  );
};

export default page;
