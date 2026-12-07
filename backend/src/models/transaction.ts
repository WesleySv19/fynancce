export interface NewTransaction {
    amount: number;
    description?: string;
    categoryId: string;
    date: string;
    notes?: string;
}

export interface Transaction extends NewTransaction {
    id: string;
}

const validateAmount = (amount: number) => {
    if (!Number.isInteger(amount) || amount === 0) {
        throw new Error("Invalid amount");
    }
};

const validateDate = (date: string) => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
        throw new Error("Invalid date format");
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
        throw new Error("Invalid date");
    }

    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Sao_Paulo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());

    if (date > today) {
        throw new Error("Date cannot be in the future");
    }
}

export const createTransaction = (data: NewTransaction): NewTransaction => {
    validateAmount(data.amount);
    validateDate(data.date);
    return data;
};


