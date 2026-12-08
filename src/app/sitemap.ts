import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { realClientProjects } from "@/data/projects";
import { buildAbsoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const corePages: MetadataRoute.Sitemap = [
    {
      url: buildAbsoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        buildAbsoluteUrl("/images/zeltrio-logo.jpg"),
        buildAbsoluteUrl("/images/it-infra/infra-datacenter-blue.jpg"),
        buildAbsoluteUrl("/images/it-infra/infra-server-rack-closeup.jpg"),
        buildAbsoluteUrl("/images/it-infra/infra-network-core.jpg"),
        buildAbsoluteUrl("/images/it-infra/infra-server-aisle.jpg"),
        buildAbsoluteUrl("/images/it-infra/infra-glass-hq.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-coding-laptop.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-team-meeting.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-collab-desk.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-strategy-room.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-office-briefing.jpg"),
        buildAbsoluteUrl("/images/it-hd/it-executive-review.jpg"),
        ...realClientProjects.map((project) =>
          buildAbsoluteUrl(project.imagePath)
        ),
      ],
    },
    {
      url: buildAbsoluteUrl("/services"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      images: servicesData.map((service) =>
        buildAbsoluteUrl(service.imagePath)
      ),
    },
    {
      url: buildAbsoluteUrl("/process"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [buildAbsoluteUrl("/images/it-hd/it-office-briefing.jpg")],
    },
    {
      url: buildAbsoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [buildAbsoluteUrl("/images/it-hd/it-collab-desk.jpg")],
    },
    {
      url: buildAbsoluteUrl("/contact"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl("/demos/clinic"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: buildAbsoluteUrl("/privacy-policy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: buildAbsoluteUrl("/terms-of-service"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: buildAbsoluteUrl(`/services/${service.slug}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [buildAbsoluteUrl(service.imagePath)],
  }));

  return [...corePages, ...servicePages];
}
