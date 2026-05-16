import { CanDeactivateFn } from '@angular/router';
import { CanComponentDeactivate } from '../../features/expenses/components/expense-add/expense-add';


export const canDeactivateGuard:
    CanDeactivateFn<CanComponentDeactivate> = (component) => {

        return component.canDeactivate();
    };