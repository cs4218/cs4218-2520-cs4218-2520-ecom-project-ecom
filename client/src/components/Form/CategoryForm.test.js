// Liu, Yiwei, A0332922J
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom"; 
import CategoryForm from "./CategoryForm"; 

describe("CategoryForm Component", () => {
  const mockHandleSubmit = jest.fn((e) => e.preventDefault()); 
  const mockSetValue = jest.fn();

  beforeEach(() => {
    mockHandleSubmit.mockClear();
    mockSetValue.mockClear();
  });
  // Liu, Yiwei, A0332922J
  test("should render the input and button correctly", () => {
    const initialValue = "Test Category";
    
    render(
      <CategoryForm 
        handleSubmit={mockHandleSubmit} 
        value={initialValue} 
        setValue={mockSetValue} 
      />
    );

    const inputElement = screen.getByPlaceholderText("Enter new category");
    expect(inputElement).toBeInTheDocument();
    expect(inputElement.value).toBe(initialValue);

    const buttonElement = screen.getByRole("button", { name: /submit/i });
    expect(buttonElement).toBeInTheDocument();
  });
  // Liu, Yiwei, A0332922J
  test("should call setValue when input changes", () => {
    render(
      <CategoryForm 
        handleSubmit={mockHandleSubmit} 
        value="" 
        setValue={mockSetValue} 
      />
    );

    const inputElement = screen.getByPlaceholderText("Enter new category");

    fireEvent.change(inputElement, { target: { value: "New Data" } });

    expect(mockSetValue).toHaveBeenCalledTimes(1);
    expect(mockSetValue).toHaveBeenCalledWith("New Data");
  });
  // Liu, Yiwei, A0332922J
  test("should call handleSubmit when form is submitted", () => {
    render(
      <CategoryForm 
        handleSubmit={mockHandleSubmit} 
        value="Data to submit" 
        setValue={mockSetValue} 
      />
    );

    const buttonElement = screen.getByRole("button", { name: /submit/i });

    fireEvent.click(buttonElement);

    expect(mockHandleSubmit).toHaveBeenCalledTimes(1);
  });
});