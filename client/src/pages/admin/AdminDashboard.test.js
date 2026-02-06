import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom/extend-expect";
import AdminDashboard from "./AdminDashboard";

jest.mock("../../components/AdminMenu", () => () => (
	<div>AdminMenuMock</div>
));

jest.mock("../../components/Layout", () => ({ children }) => (
	<div>{children}</div>
));

jest.mock("../../context/auth", () => ({
	useAuth: jest.fn(),
}));

jest.mock("../../context/cart", () => ({
	useCart: jest.fn(),
}));

jest.mock("../../context/search", () => ({
	useSearch: jest.fn(),
}));

jest.mock("../../hooks/useCategory", () => jest.fn());

const { useAuth } = require("../../context/auth");
const { useCart } = require("../../context/cart");
const { useSearch } = require("../../context/search");
const useCategory = require("../../hooks/useCategory");

const renderWithAuth = (authState) => {
	useAuth.mockReturnValue([authState, jest.fn()]);
	useCart.mockReturnValue([[], jest.fn()]);
	useSearch.mockReturnValue([{ keyword: "", results: [] }, jest.fn()]);
	useCategory.mockReturnValue([]);

	return render(
		<MemoryRouter>
			<AdminDashboard />
		</MemoryRouter>,
	);
};

describe("AdminDashboard", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it("renders the admin menu", () => {
		const { getByText } = renderWithAuth({ user: null });

		expect(getByText("AdminMenuMock")).toBeInTheDocument();
	});

	it("renders admin name", () => {
		const { getByText } = renderWithAuth({
			user: {
				name: "Alice Admin",
				email: "alice@example.com",
				phone: "123",
			},
		});

		expect(getByText(/Admin Name\s*:\s*Alice Admin/i)).toBeInTheDocument();
	});

	it("renders admin email", () => {
		const { getByText } = renderWithAuth({
			user: {
				name: "Alice Admin",
				email: "alice@example.com",
				phone: "123",
			},
		});

		expect(getByText(/Admin Email\s*:\s*alice@example\.com/i)).toBeInTheDocument();
	});

	it("renders admin contact", () => {
		const { getByText } = renderWithAuth({
			user: {
				name: "Alice Admin",
				email: "alice@example.com",
				phone: "123",
			},
		});

		expect(getByText(/Admin Contact\s*:\s*123/i)).toBeInTheDocument();
	});

	it("renders empty name label when auth is empty", () => {
		const { getByText } = renderWithAuth({ user: null });

		expect(getByText(/Admin Name\s*:\s*$/i)).toBeInTheDocument();
	});

	it("renders empty email label when auth is empty", () => {
		const { getByText } = renderWithAuth({ user: null });

		expect(getByText(/Admin Email\s*:\s*$/i)).toBeInTheDocument();
	});

	it("renders empty contact label when auth is empty", () => {
		const { getByText } = renderWithAuth({ user: null });

		expect(getByText(/Admin Contact\s*:\s*$/i)).toBeInTheDocument();
	});
});
