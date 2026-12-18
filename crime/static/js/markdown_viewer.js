import DOMPurify from "dompurify";
import { marked } from "marked";

marked.setOptions({ gfm: true });

function styleHeadings(viewer) {
    viewer.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
        const level = parseInt(heading.tagName.substring(1));
        const sizeClass = level === 1
            ? "text-2xl font-bold tracking-tight sm:text-3xl"
            : level === 2
                ? "text-xl font-semibold"
                : level === 3
                    ? "text-lg font-medium"
                    : level === 4
                        ? "text-base font-semibold"
                        : "text-sm font-semibold";
        heading.className = `mt-5 mb-2 ${sizeClass} text-slate-950`;
    });
}

function styleMarkdownElements(viewer) {
    viewer.querySelectorAll("p").forEach((paragraph) => {
        paragraph.className = "my-3 leading-7 text-slate-700 first:mt-0";
    });

    viewer.querySelectorAll("ul").forEach((list) => {
        list.className = "my-3 list-disc space-y-1 pl-6 marker:text-cyan-700";
    });
    viewer.querySelectorAll("ol").forEach((list) => {
        list.className = "my-3 list-decimal space-y-1 pl-6 marker:text-cyan-700";
    });
    viewer.querySelectorAll("li").forEach((item) => {
        item.className = "pl-1";
    });

    viewer.querySelectorAll("blockquote").forEach((quote) => {
        quote.className = "my-4 border-l-4 border-slate-300 pl-4 italic text-slate-600";
    });
    viewer.querySelectorAll("pre").forEach((block) => {
        block.className = "my-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100";
    });
    viewer.querySelectorAll("code").forEach((code) => {
        code.className = code.parentElement.tagName === "PRE"
            ? "font-mono"
            : "rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800";
    });

    viewer.querySelectorAll("a").forEach((link) => {
        link.className = "font-medium text-cyan-800 underline underline-offset-2";
    });
    viewer.querySelectorAll("hr").forEach((rule) => {
        rule.className = "my-4 border-slate-200";
    });
}

function styleTables(viewer) {
    viewer.querySelectorAll("table").forEach((table) => {
        const wrapper = document.createElement("div");
        wrapper.className = "mt-4 overflow-x-auto";
        table.className = "min-w-full border-collapse text-sm";

        table.querySelectorAll("th, td").forEach((cell) => {
            const alignment = cell.getAttribute("align");
            const alignmentClass = alignment === "center"
                ? "text-center"
                : alignment === "right"
                    ? "text-right"
                    : "text-left";
            cell.className = cell.tagName === "TH"
                ? `border border-slate-300 bg-slate-100 px-3 py-2 font-semibold text-slate-900 ${alignmentClass}`
                : `border border-slate-200 px-3 py-2 align-top ${alignmentClass}`;

            if (cell.tagName === "TH") cell.scope = "col";
        });

        table.parentNode.insertBefore(wrapper, table);
        wrapper.append(table);
    });
}

document.querySelectorAll("[data-markdown-viewer]").forEach((viewer) => {
    const markdown = viewer.textContent;
    viewer.innerHTML = DOMPurify.sanitize(marked.parse(markdown));
    styleTables(viewer);
    styleHeadings(viewer);
    styleMarkdownElements(viewer);
});
