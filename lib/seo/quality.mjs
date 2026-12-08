export const TARGET_POSTAL_CODE = "411057";

// Editorial dates use the business timezone, including builds before UTC midnight.
function validDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value && Date.parse(`${value}T00:00:00+05:30`) <= Date.now();
}

export function locationQualityIssues(record) {
  const issues = [];
  const present = (value) => typeof value === "string" && value.trim().length > 0;
  if (record.postalCode !== TARGET_POSTAL_CODE) issues.push("outside target PIN");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug || "")) issues.push("invalid slug");
  if (!["locality", "township"].includes(record.kind)) issues.push("invalid location kind");
  if (!record.source?.address?.includes(TARGET_POSTAL_CODE)) issues.push("missing PIN evidence");
  try { if (new URL(record.source?.url).protocol !== "https:") issues.push("invalid evidence URL"); }
  catch { issues.push("invalid evidence URL"); }
  if (!validDate(record.updatedAt) || !validDate(record.source?.checkedAt)) issues.push("invalid review date");
  if (![record.name, record.summary, record.addressContext, record.source?.label].every(present)) issues.push("missing local context");
  if (!Array.isArray(record.sections) || record.sections.length < 2 || record.sections.some((section) => !present(section.heading) || !present(section.body))) issues.push("missing local guidance");
  if (!Array.isArray(record.checklist) || record.checklist.length < 3 || !record.checklist.every(present)) issues.push("missing enquiry checklist");
  if (!present(record.faq?.question) || !present(record.faq?.answer)) issues.push("missing local FAQ");
  return issues;
}

export function isPublishableLocation(record) {
  return record.status === "published" && locationQualityIssues(record).length === 0;
}

export function contentSimilarity(a, b) {
  const shingles = (text) => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
    return new Set(words.slice(0, -3).map((_, index) => words.slice(index, index + 4).join(" ")));
  };
  const left = shingles(a), right = shingles(b);
  const union = new Set([...left, ...right]);
  return union.size ? [...left].filter((item) => right.has(item)).length / union.size : 1;
}

export function catalogQualityIssues(records, guides) {
  const issues = [];
  const unique = (values, label) => { if (new Set(values).size !== values.length) issues.push(`duplicate ${label}`); };
  unique(records.map((record) => record.slug), "location slug");
  unique(guides.map((guide) => guide.slug), "care slug");
  const published = records.filter((record) => record.status === "published");
  for (const record of records) {
    if (!["draft", "published"].includes(record.status)) issues.push(`${record.slug}: invalid status`);
    if (record.status !== "published") continue;
    issues.push(...locationQualityIssues(record).map((issue) => `${record.slug}: ${issue}`));
    if (!Array.isArray(record.relatedSlugs)) { issues.push(`${record.slug}: missing related locations`); continue; }
    for (const slug of [...record.relatedSlugs, ...(record.parentSlug ? [record.parentSlug] : [])]) {
      if (slug === record.slug || !published.some((other) => other.slug === slug)) issues.push(`${record.slug}: broken relation ${slug}`);
    }
    const visited = new Set([record.slug]);
    let parent = record.parentSlug;
    while (parent) {
      if (visited.has(parent)) { issues.push(`${record.slug}: circular parent`); break; }
      visited.add(parent);
      parent = records.find((other) => other.slug === parent)?.parentSlug;
    }
  }
  for (const guide of guides) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.slug) || !guide.title?.trim() || !guide.description?.trim() || !guide.intro?.trim() || !guide.faq?.answer?.trim() || !guide.faq?.question?.trim() || !guide.checklist?.length || !guide.sections?.length || guide.sections.some((s) => !s.heading?.trim() || !s.body?.trim()) || !validDate(guide.updatedAt)) issues.push(`${guide.slug}: incomplete care guide`);
    for (const slug of guide.relatedSlugs || []) if (slug === guide.slug || !guides.some((other) => other.slug === slug)) issues.push(`${guide.slug}: broken care relation ${slug}`);
  }
  const pages = [...published, ...guides];
  for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) {
    const text = (page) => (page.sections || []).map((s) => s.body).join(" ");
    if (contentSimilarity(text(pages[i]), text(pages[j])) > 0.65) issues.push(`similar content: ${pages[i].slug} / ${pages[j].slug}`);
  }
  return issues;
}
