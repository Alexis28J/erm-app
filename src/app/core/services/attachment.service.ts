import { Injectable } from '@angular/core';
import { ExpenseAttachment } from '../interfaces/expense';

/**
 * This service provides methods for handling file attachments related to expenses.
 * It provides functionality to convert files into ExpenseAttachment objects.
 */

@Injectable({
    providedIn: 'root'
})

export class AttachmentService {

    /**
     * METODO PER CONVERTIRE UN FILE IN UN OGGETTO ExpenseAttachment
     */
    /**
     * Converts a file into an ExpenseAttachment object.
     * Converts the file into a base64-encoded string and wraps it in an ExpenseAttachment object.
     * @param file The file to be converted.
     * @returns A promise that resolves to an ExpenseAttachment object 
     * containing the file's name, type, and content (base64-encoded).
     */
    fileToAttachment(
        file: File
    ): Promise<ExpenseAttachment> {

        return new Promise(resolve => {

            const reader = new FileReader();

            reader.onload = () => {

                resolve({
                    fileName: file.name,
                    fileType: file.type,
                    fileContent: reader.result as string
                })

            }

            reader.readAsDataURL(file);
        })
    }

}



// VS Code Counter: 22 code lines (16/11/2026)
