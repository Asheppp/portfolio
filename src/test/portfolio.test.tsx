import React, { StrictMode } from "react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, within, fireEvent, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const pushMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectMarquee } from "@/components/ProjectMarquee";
import { About } from "@/components/About";
import { SelectedWork } from "@/components/SelectedWork";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { EmailButton } from "@/components/EmailButton";
import { Reveal } from "@/components/Reveal";
import { projects, getAdjacentProjects, getProject } from "@/data/projects";
import { profile, getSocialLinks } from "@/data/profile";

describe("Ihsan Dev Portfolio — Codebase QA & Bug Hunt", () => {
  beforeEach(() => {
    cleanup();
    pushMock.mockReset();
    vi.clearAllMocks();
  });

  it("renders all homepage sections cleanly under StrictMode without console errors", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const withPreviews = projects.map((p) => ({ ...p, preview: null }));
    const paletteProjects = projects.map((p) => ({
      slug: p.slug,
      title: p.title,
      categoryLabel: p.categoryLabel,
    }));

    render(
      <StrictMode>
        <Navbar />
        <main id="main">
          <Hero cvAvailable={false} />
          <ProjectMarquee
            items={withPreviews.map(({ slug, title, preview }) => ({
              slug,
              title,
              preview,
            }))}
          />
          <About photo={null} campusLogo={null} />
          <SelectedWork projects={withPreviews} />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <CommandPalette projects={paletteProjects} email="test@ihsan.dev" />
      </StrictMode>
    );

    expect(
      screen.getByRole("heading", { level: 1 })
    ).toHaveTextContent(profile.fullName);
    expect(screen.getByRole("button", { name: /Download CV/i })).toBeDisabled();
    expect(screen.getAllByRole("link", { name: /Email Me/i })[0]).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(screen.getByRole("link", { name: /Connect on LinkedIn/i })).toHaveAttribute("href", profile.linkedinUrl);
    expect(screen.getByText("Politeknik Negeri Semarang (Polines)")).toBeInTheDocument();
    expect(screen.getByText("Certifications")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LP Tennis" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Root-Fall" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "PhisguardID" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dewan Dakwah Semarang Website" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Edge-Cloud Active Learning YOLO" })
    ).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
    warnSpy.mockRestore();
  });

  it("filters projects accurately in SelectedWork and updates live count", async () => {
    const user = userEvent.setup();
    const withPreviews = projects.map((p) => ({ ...p, preview: null }));

    render(<SelectedWork projects={withPreviews} />);

    expect(screen.getByText("Showing 5 projects")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Web" }));
    expect(screen.getByText("Showing 2 projects")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LP Tennis" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dewan Dakwah Semarang Website" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Root-Fall" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Security" }));
    expect(screen.getByText("Showing 1 project")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "PhisguardID" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Showing 5 projects")).toBeInTheDocument();
  });

  it("Navbar opens/closes mobile menu on Escape and outside click", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Navbar />
        <div data-testid="outside">Outside area</div>
      </div>
    );

    const menuBtn = screen.getByRole("button", { name: "Open menu" });
    await user.click(menuBtn);
    expect(document.getElementById("mobile-menu")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(document.getElementById("mobile-menu")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(document.getElementById("mobile-menu")).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByTestId("outside"));
    expect(document.getElementById("mobile-menu")).not.toBeInTheDocument();
  });

  it("CommandPalette opens on Ctrl+K, filters items, navigates on Enter, and copies email", async () => {
    const user = userEvent.setup();
    const paletteProjects = projects.map((p) => ({
      slug: p.slug,
      title: p.title,
      categoryLabel: p.categoryLabel,
    }));

    render(<CommandPalette projects={paletteProjects} email="ihsan@ihsan.dev" />);

    const writeSpy = vi.spyOn(navigator.clipboard, "writeText");

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog = screen.getByRole("dialog", { name: "Command palette" });
    const input = within(dialog).getByRole("combobox");

    await user.type(input, "LP Tennis");
    await user.keyboard("{Enter}");
    expect(pushMock).toHaveBeenCalledWith("/projects/lp-tennis");

    // Reopen and test Copy email action
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const dialog2 = screen.getByRole("dialog", { name: "Command palette" });
    const input2 = within(dialog2).getByRole("combobox");
    await user.type(input2, "Copy email");
    await user.keyboard("{Enter}");
    expect(writeSpy).toHaveBeenCalledWith("ihsan@ihsan.dev");
  });

  it("EmailButton copies email when clicked and renders disabled button when empty", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<EmailButton email="" />);
    expect(screen.getByRole("button", { name: /Email coming soon/i })).toBeDisabled();

    rerender(<EmailButton email="hello@ihsan.dev" />);
    const writeSpy = vi.spyOn(navigator.clipboard, "writeText");
    await user.click(screen.getByRole("link", { name: /Email Me/i }));
    expect(writeSpy).toHaveBeenCalledWith("hello@ihsan.dev");
  });

  it("Reveal keeps is-visible class even after parent re-renders with updated className", () => {
    const { rerender } = render(
      <Reveal className="step-1">
        <span>Content</span>
      </Reveal>
    );
    const el = screen.getByText("Content").parentElement!;
    expect(el).toHaveClass("is-visible");

    rerender(
      <Reveal className="step-2">
        <span>Content</span>
      </Reveal>
    );
    expect(el).toHaveClass("is-visible");
    expect(el).toHaveClass("step-2");
  });

  it("data integrity: all project slugs, adjacent lookup, and social links are valid", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(projects.length);

    for (const slug of slugs) {
      expect(getProject(slug)).toBeDefined();
      const { prev, next } = getAdjacentProjects(slug);
      expect(prev.slug).not.toBe(slug);
      expect(next.slug).not.toBe(slug);
    }

    const socials = getSocialLinks();
    expect(socials.length).toBeGreaterThanOrEqual(1);
    expect(socials[0].label).toBe("GitHub");
  });
});
