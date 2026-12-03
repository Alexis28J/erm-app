'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">erm-app documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="architecture.html" data-type="chapter-link">
                                        <span class="icon ion-ios-git-branch"></span>Architecture
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/App.html" data-type="entity-link" >App</a>
                            </li>
                            <li class="link">
                                <a href="components/AttachmentList.html" data-type="entity-link" >AttachmentList</a>
                            </li>
                            <li class="link">
                                <a href="components/ConfirmAction.html" data-type="entity-link" >ConfirmAction</a>
                            </li>
                            <li class="link">
                                <a href="components/CustomDatepicker.html" data-type="entity-link" >CustomDatepicker</a>
                            </li>
                            <li class="link">
                                <a href="components/EditRequest.html" data-type="entity-link" >EditRequest</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeDashboard.html" data-type="entity-link" >EmployeeDashboard</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeDetails.html" data-type="entity-link" >EmployeeDetails</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeLayout.html" data-type="entity-link" >EmployeeLayout</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeList.html" data-type="entity-link" >EmployeeList</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeNavbar.html" data-type="entity-link" >EmployeeNavbar</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeNote.html" data-type="entity-link" >EmployeeNote</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeRequestHistory.html" data-type="entity-link" >EmployeeRequestHistory</a>
                            </li>
                            <li class="link">
                                <a href="components/EmployeeStatistics.html" data-type="entity-link" >EmployeeStatistics</a>
                            </li>
                            <li class="link">
                                <a href="components/ExpenseEditor.html" data-type="entity-link" >ExpenseEditor</a>
                            </li>
                            <li class="link">
                                <a href="components/ExpenseLimitsSettings.html" data-type="entity-link" >ExpenseLimitsSettings</a>
                            </li>
                            <li class="link">
                                <a href="components/ExpenseList.html" data-type="entity-link" >ExpenseList</a>
                            </li>
                            <li class="link">
                                <a href="components/Home.html" data-type="entity-link" >Home</a>
                            </li>
                            <li class="link">
                                <a href="components/HrDashboard.html" data-type="entity-link" >HrDashboard</a>
                            </li>
                            <li class="link">
                                <a href="components/HrLayout.html" data-type="entity-link" >HrLayout</a>
                            </li>
                            <li class="link">
                                <a href="components/HrNavbar.html" data-type="entity-link" >HrNavbar</a>
                            </li>
                            <li class="link">
                                <a href="components/HrNotes.html" data-type="entity-link" >HrNotes</a>
                            </li>
                            <li class="link">
                                <a href="components/HrSettings.html" data-type="entity-link" >HrSettings</a>
                            </li>
                            <li class="link">
                                <a href="components/Login.html" data-type="entity-link" >Login</a>
                            </li>
                            <li class="link">
                                <a href="components/NewRequest.html" data-type="entity-link" >NewRequest</a>
                            </li>
                            <li class="link">
                                <a href="components/ProgressBar.html" data-type="entity-link" >ProgressBar</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestDetail.html" data-type="entity-link" >RequestDetail</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestDetails.html" data-type="entity-link" >RequestDetails</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestDetailsCard.html" data-type="entity-link" >RequestDetailsCard</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestInfo.html" data-type="entity-link" >RequestInfo</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestList.html" data-type="entity-link" >RequestList</a>
                            </li>
                            <li class="link">
                                <a href="components/RequestList-1.html" data-type="entity-link" >RequestList</a>
                            </li>
                            <li class="link">
                                <a href="components/ResetPassword.html" data-type="entity-link" >ResetPassword</a>
                            </li>
                            <li class="link">
                                <a href="components/ReviewActions.html" data-type="entity-link" >ReviewActions</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalProgressBar.html" data-type="entity-link" >TotalProgressBar</a>
                            </li>
                            <li class="link">
                                <a href="components/TotalRequestedApproved.html" data-type="entity-link" >TotalRequestedApproved</a>
                            </li>
                            <li class="link">
                                <a href="components/UserManagement.html" data-type="entity-link" >UserManagement</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AttachmentService.html" data-type="entity-link" >AttachmentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ConfigService.html" data-type="entity-link" >ConfigService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/EditRequestFacade.html" data-type="entity-link" >EditRequestFacade</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ExcelExportService.html" data-type="entity-link" >ExcelExportService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/FocusService.html" data-type="entity-link" >FocusService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LanguageService.html" data-type="entity-link" >LanguageService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NewRequestFacade.html" data-type="entity-link" >NewRequestFacade</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/Notification.html" data-type="entity-link" >Notification</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RefundRequestService.html" data-type="entity-link" >RefundRequestService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RequestFormFacade.html" data-type="entity-link" >RequestFormFacade</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/authGuard.html" data-type="entity-link" >authGuard</a>
                            </li>
                            <li class="link">
                                <a href="guards/configResolver.html" data-type="entity-link" >configResolver</a>
                            </li>
                            <li class="link">
                                <a href="guards/requestResolver.html" data-type="entity-link" >requestResolver</a>
                            </li>
                            <li class="link">
                                <a href="guards/roleGuard.html" data-type="entity-link" >roleGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AppConfig.html" data-type="entity-link" >AppConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/Expense.html" data-type="entity-link" >Expense</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExpenseAttachment.html" data-type="entity-link" >ExpenseAttachment</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExpenseCategory.html" data-type="entity-link" >ExpenseCategory</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExpenseLimit.html" data-type="entity-link" >ExpenseLimit</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RefundRequest.html" data-type="entity-link" >RefundRequest</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RequestWithUser.html" data-type="entity-link" >RequestWithUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/User.html" data-type="entity-link" >User</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#pipes-links"' :
                                'data-bs-target="#xs-pipes-links"' }>
                                <span class="icon ion-md-funnel"></span>
                                <span>Pipes</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="pipes-links"' : 'id="xs-pipes-links"' }>
                                <li class="link">
                                    <a href="pipes/TranslatePipe.html" data-type="entity-link" >TranslatePipe</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});
