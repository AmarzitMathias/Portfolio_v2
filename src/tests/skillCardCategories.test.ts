import { expect, test } from 'vitest'
import { SKILL_CATEGORIES } from '../types/portfolio'
import { CARDS, getSkillCard, SKILL_CARDS } from '../themes/classic/skillCardCategories'

test('getSkillCard function test', () => {
    expect(getSkillCard('JavaScript')).toBe('Frontend') // Ensure the function returns the correct skill card
    expect(getSkillCard('Python (Django)')).toBe('Backend') // Ensure the function returns the correct skill card
    expect(getSkillCard('Visual Studio Code')).toBe('Tools') // Ensure the function returns the correct skill card
    expect(getSkillCard('NonExistentSkill')).toBeUndefined() // Ensure the function returns undefined for a non-existent skill
})

test('Each skill category belongs to exactly one card', () => {
    for (const category of SKILL_CATEGORIES) {
        // Count how many cards include this category
        const cardCount = CARDS.filter((card) => SKILL_CARDS[card].includes(category)).length
        // Expect that each skill category is included in exactly one card
        expect(cardCount, category).toBe(1)
    }
})
