import {describe, expect, beforeEach, it} from 'vitest';
import {LogicTrainerComponent} from './logic-trainer.component';
import {ComponentFixture, TestBed} from '@angular/core/testing';

describe('LogicTrainerComponent', () => {
    let component: LogicTrainerComponent;
    let fixture: ComponentFixture<LogicTrainerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [LogicTrainerComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(LogicTrainerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('component font size is available and in pixels', () => {
        expect(component.fontSize).toBeGreaterThan(10);
    });
});
