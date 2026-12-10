import React from "react";
import type { Metadata } from "next";
import Layout from "@/component/layout/Layout";
import VideoModal from "@/component/modal/VideoModal";
import BlogSection2 from "@/component/blog/BlogSection2";
import ActivitySection2 from "@/component/activity/ActivitySection2";
import ContactSection2 from "@/component/contact/ContactSection2";
import TeamSection from "@/component/team/TeamSection";
import CounterSection from "@/component/counter/CounterSection";
import CourseSection2 from "@/component/courses/CourseSection2";
import ContactSection from "@/component/contact/ContactSection";
import AboutSection3 from "@/component/about/AboutSection3";
import CategorySection3 from "@/component/category/CategorySection3";
import BannerSection3 from "@/component/banner/BannerSection3";
import AboutSection from "@/component/about/AboutSection";
import BlogSection from "@/component/blog/BlogSection";
import {
  ActivityType,
  BlogType,
  CategoryType,
  CourseType,
  TeamType,
} from "@/types";
import {
  getActivity,
  getBlog,
  getCategory,
  getCourse,
  getTeam,
} from "@/sanity/sanity.query";

export const metadata: Metadata = {
  title: "SMP Islam Modern Al-Fakhir | Home",
  description:
    "SMP Islam yang mengusung konsep modern, mengadopsi model kelas dan program internasional, namun tetap mengutamakan pendidikan karakter, moral, akhlak dan nilai-nilai keislaman.",
  alternates: { canonical: "https://smpi.alfakhirschool.sch.id/" },
};
const page = async () => {
  const teamData: TeamType[] = await getTeam();
  const activityData: ActivityType[] = await getActivity();
  const blogData: BlogType[] = await getBlog();
  // const categoryData: CategoryType[] = await getCategory();
  // const courseData: CourseType[] = await getCourse();
  return (
    <Layout>
      <div className="home_3">
        <BannerSection3 />
        {/* {categoryData && <CategorySection3 categoryData={categoryData} />} */}
        <AboutSection />
        {/* <AboutSection3 style="about_3" /> */}
        {/* <ContactSection /> */}
        {/* {courseData && <CourseSection2 courseData={courseData} />} */}
        {/* <CounterSection /> */}
        {teamData && (
          <TeamSection style="tf__team_3 pt_250 pb_100" teamData={teamData} />
        )}
        {/* <ContactSection2 /> */}
        {activityData && (
          <ActivitySection2
            style="tf__activities_3 tf__activities_slider_area mt_100 pt_95 pb_100"
            activityData={activityData}
          />
        )}
        {blogData && <BlogSection blogData={blogData} />}
        <VideoModal />
      </div>
    </Layout>
  );
};

export default page;
