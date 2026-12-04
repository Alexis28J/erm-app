/** Angular Modules */
import { Injectable } from '@angular/core';

/** Interfaces */
import { RefundRequest } from '../interfaces/refund-request';
import { User } from '../interfaces/user';

/** SheetJS (XLSX) library for Excel file manipulation */
import * as XLSX from 'xlsx';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Service for exporting data to Excel files within the application.
 * 
 * It provides methods for exporting refund requests and employee data to Excel format.
 */

@Injectable({
    providedIn: 'root'
})

export class ExcelExportService {

    /**
     * This method exports the refund requests to an Excel file, including request details 
     * 
     * like employee (who made the request), reference month, status, requested amount, 
     * 
     * approved amount, creation date, and last update date.
     * 
     * @param requests The list of refund requests to be exported.
     * 
     * @param users The list of users to match with the refund requests.
     */
    exportRequests(requests: RefundRequest[], users: User[]): void {

        const data = requests.map(request => {

            const employee = users.find(
                user => Number(user.id) === Number(request.userId)
            );

            return {
                Employee: `${employee?.name ?? ''} ${employee?.surname ?? ''}`,
                ReferenceMonth: new Date(request.referenceMonth).toLocaleDateString(undefined, { year: 'numeric', month: 'numeric' }),

                Status:
                    request.status === 'PENDING' ? 'Pending'
                        : request.status === 'APPROVED' ? 'Approved'
                            : request.status === 'REJECTED' ? 'Rejected'
                                : request.status === 'PARTIAL_APPROVED' ? 'Partial Approved'
                                    : request.status === 'IN_PROGRESS' ? 'In Progress'
                                        : request.status === 'DRAFT' ? 'Draft'
                                            : request.status,

                RequestedAmount: Number(request.totalRequestedAmount),
                ApprovedAmount: Number(request.totalApprovedAmount ?? 0),
                CreationDate: new Date(request.creationDate).toLocaleDateString(),
                LastUpdateDate: new Date(request.lastUpdateDate).toLocaleDateString()
            }
        })

        /** 
         * 2. It creates a worksheet from the data 
        */
        const worksheet = XLSX.utils.json_to_sheet(data);

        /** 
         * 2.1. It gets the range of cells in the worksheet 
         */
        const range = XLSX.utils.decode_range(worksheet['!ref']!);


        /** 
         * Column D = RequestedAmount 
         */
        for (let row = 1; row <= range.e.r; row++) {
            const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: 3 })];

            if (cell) {
                cell.t = 'n';
                cell.z = '#,##0.00 €';
            }
        }


        /** 
         * Column E = ApprovedAmount 
         */
        for (let row = 1; row <= range.e.r; row++) {
            const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: 4 })];

            if (cell) {
                cell.t = 'n';
                cell.z = '#,##0.00 €';
            }
        }

        /** 
         * In summary, at point 2.1 I get the range of cells actually used. 
         * 
         * This allows me to iterate over the correct rows and format columns D and E as numbers with two decimals and the euro symbol.
         */


        /** 
         * 2.2. It sets the column widths for the worksheet 
         */
        worksheet['!cols'] = [
            { wch: 30 },
            { wch: 20 },
            { wch: 25 },
            { wch: 20 },
            { wch: 20 },
            { wch: 25 },
            { wch: 25 }
        ]

        /** 
         * 3. It creates a new workbook 
         */
        const workbook = XLSX.utils.book_new();

        /** 
         * 4. It adds the worksheet to the workbook 
         */
        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            'Requests'
        );

        /** 
         * 5. It creates the Excel file name based on the current date 
         */
        const fileName = `refund-request-${new Date().toISOString().slice(0, 10)}.xlsx`;

        /** 
         * 6. It writes the workbook to an Excel file 
         */
        XLSX.writeFile(
            workbook,
            fileName
        );

    }


    /**
     * This method exports the list of employees to an Excel file.
     *  
     * The exported file includes employee details such as name, surname, email, and active status.
     * 
     * @param users The list of users to be exported.
     */
    exportEmployees(users: User[]): void {
        const data = users.map(user => ({
            Name: user.name,
            Surname: user.surname,
            Email: user.email,
            Active: user.active ? 'Active' : 'Inactive'
        }));

        /** 
         * It creates a worksheet from the employee data 
         */
        const worksheet = XLSX.utils.json_to_sheet(data);

        /** 
         * It sets the column widths for the worksheet 
         */
        worksheet['!cols'] = [
            { wch: 20 },
            { wch: 20 },
            { wch: 35 },
            { wch: 15 }
        ]

        /** 
         * It creates a new workbook and adds the worksheet to it 
         */
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            'Employees'
        );


        /** 
         * It creates the Excel file name based on the current date 
         */
        const fileName = `employee-list-${new Date().toISOString().slice(0, 10)}.xlsx`;

        /** 
         * It writes the workbook to an Excel file 
         */
        XLSX.writeFile(
            workbook,
            fileName
        )

    }

}



// VS Code Counter: 94 code lines (03/11/2026)