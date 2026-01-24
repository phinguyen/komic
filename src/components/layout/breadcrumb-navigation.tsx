import Link from "next/link";
import { Fragment } from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface BreadcrumbItemData {
	label: string;
	href?: string;
}

interface BreadcrumbNavigationProps {
	items: BreadcrumbItemData[];
	className?: string;
}

export function BreadcrumbNavigation({
	items,
	className,
}: BreadcrumbNavigationProps) {
	return (
		<Breadcrumb className={className}>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink asChild>
						<Link href="/">Home</Link>
					</BreadcrumbLink>
				</BreadcrumbItem>
				{items.map((item, index) => (
					<Fragment key={item.label}>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							{item.href && index < items.length - 1 ? (
								<BreadcrumbLink asChild>
									<Link href={item.href}>{item.label}</Link>
								</BreadcrumbLink>
							) : (
								<BreadcrumbPage>{item.label}</BreadcrumbPage>
							)}
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
