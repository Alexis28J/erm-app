import { UserRole } from './enum';
import { RefundRequest } from './refund-request';


/**
 * Interface representing a user within the application.
 * 
 * The user contains personal details, role, and system configuration information.
 * 
 * User represents an individual using the application, including their personal 
 * 
 * and role-related information.
 */

export interface User {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  employeeCode: string;
  role: UserRole;
  active?: boolean;

  systemConfig?: boolean;
}


/**
 * Interface representing a refund request along with the associated user.
 * 
 * Extends the RefundRequest interface and adds a user property.
 * 
 * Is useful for scenarios where both the refund request and the 
 * 
 * associated user information are needed together.
 */
export interface RequestWithUser extends RefundRequest {
  user: User;
}



// VS Code counter: 16 code lines (22/10/2026)
