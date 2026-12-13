/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    QUERY_ALL_BLOGS_DANGER_ONLY_FOR_STATIC_PARAMS_RESULT,
    QUERY_ALL_CAREERS_DANGER_ONLY_FOR_STATIC_PARAMS_RESULT,
    QUERY_ALL_PUBLIC_BLOGS_RESULT,
    QUERY_ALL_PUBLIC_CAREERS_RESULT,
    QUERY_SPECIFIC_BLOG_RESULT,
    QUERY_SPECIFIC_CAREER_RESULT
} from "@/sanity/types"
import { getCareerCategory } from "@/utils/careerCategory"
import { intersection } from "lodash"

export const mostRelatedBlogs = ({
    allItems,
    currentItem,
    amount = 3
}: {
    allItems: QUERY_ALL_BLOGS_DANGER_ONLY_FOR_STATIC_PARAMS_RESULT | QUERY_ALL_PUBLIC_BLOGS_RESULT
    currentItem: QUERY_SPECIFIC_BLOG_RESULT
    amount?: number
}) => {
    if (!currentItem || !allItems || !currentItem.slug?.current) return undefined

    const mostRelatedItems: any = []

    allItems
        // first filter out the item we are currently on
        .filter((c) => c.slug?.current !== currentItem.slug?.current)
        // now find the similarities between every other item and the current item
        .forEach((c) => {
            mostRelatedItems.push({
                ...c,
                // number of similar tags
                score: intersection(c.category, currentItem.category).length
            })
        })

    // sort it based on the score and only keep the best `amount` results
    mostRelatedItems.sort((a: any, b: any) => b.score - a.score).splice(amount)

    return mostRelatedItems
}

export const mostRelatedCareers = ({
    allItems,
    currentItem,
    amount = 3
}: {
    allItems: QUERY_ALL_CAREERS_DANGER_ONLY_FOR_STATIC_PARAMS_RESULT | QUERY_ALL_PUBLIC_CAREERS_RESULT
    currentItem: QUERY_SPECIFIC_CAREER_RESULT
    amount?: number
}) => {
    if (!currentItem || !allItems || !currentItem.slug?.current) return undefined

    const mostRelatedItems: any = []

    const currentCategory = getCareerCategory(currentItem)

    allItems
        // first filter out the item we are currently on
        .filter((c) => c.slug?.current !== currentItem.slug?.current)
        // now find the similarities between every other item and the current item
        .forEach((c) => {
            const category = getCareerCategory(c)
            mostRelatedItems.push({
                ...c,
                // same category (and business) scores highest
                score: category && category === currentCategory ? 1 : 0
            })
        })

    // sort it based on the score and only keep the best `amount` results
    mostRelatedItems.sort((a: any, b: any) => b.score - a.score).splice(amount)

    return mostRelatedItems
}
