import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom/extend-expect";
import AdminMenu from "./AdminMenu";

const renderAdminMenu = () =>
	render(
		<MemoryRouter>
			<AdminMenu />
		</MemoryRouter>,
	);

describe("AdminMenu", () => {
	it("renders the admin panel heading", () => {
		const { getByText } = renderAdminMenu();

		expect(getByText("Admin Panel")).toBeInTheDocument();
	});

	it("renders the create category link", () => {
		const { getByRole } = renderAdminMenu();
		const link = getByRole("link", { name: /create category/i });

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/dashboard/admin/create-category");
	});

	it("renders the create product link", () => {
		const { getByRole } = renderAdminMenu();
		const link = getByRole("link", { name: /create product/i });

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/dashboard/admin/create-product");
	});

	it("renders the products link", () => {
		const { getByRole } = renderAdminMenu();
		const link = getByRole("link", { name: /^products$/i });

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/dashboard/admin/products");
	});

	it("renders the orders link", () => {
		const { getByRole } = renderAdminMenu();
		const link = getByRole("link", { name: /orders/i });

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute("href", "/dashboard/admin/orders");
	});
});
