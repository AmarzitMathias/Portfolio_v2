import { expect, test } from 'vitest'
import { SKILL_CATEGORIES } from '../types/portfolio'
import { CARDS, getSkillCard, SKILL_CARDS } from '../themes/classic/skillCardCategories'

test('getSkillCard function test', () => {
    expect(getSkillCard('JavaScript')).toBe('Frontend')
    expect(getSkillCard('Python (Django)')).toBe('Backend')
    expect(getSkillCard('Visual Studio Code')).toBe('Tools')
    expect(getSkillCard('NonExistentSkill')).toBeUndefined()
})

test('Each skill category belongs to exactly one card', () => {
    for (const category of SKILL_CATEGORIES) {
        const cardCount = CARDS.filter((card) => SKILL_CARDS[card].includes(category)).length
        expect(cardCount, category).toBe(1)
    }
})
