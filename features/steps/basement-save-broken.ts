import { Given } from '@cucumber/cucumber'
import { BASEMENT_SAVE_KEY } from '../../src/save'

Given('the saved basement progress is broken', () => localStorage.setItem(BASEMENT_SAVE_KEY, '{not json'))
