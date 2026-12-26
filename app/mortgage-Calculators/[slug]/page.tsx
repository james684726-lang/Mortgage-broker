import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { calculators } from "@/lib/calculator-cards";
import { CalculatorTool } from "@/components/CalculatorTool";

const PREFIX = "/mortgage-Calculators/";
const tools = calculators.filter((c) => c.href.startsWith(PREFIX));
const find = (slug: string) => tools.find((c) => c.href === PREFIX + slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map((c) => ({ slug: c.href.slice(PREFIX.length) }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const calc = find((await params).slug);
  return calc ? { title: `${calc.title} | LendPro`, description: calc.description } : {};
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const calc = find(slug);
  if (!calc) notFound();
  return <CalculatorTool slug={slug} title={calc.title} details={calc.details} />;
}
