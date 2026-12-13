type Comment = {
    id: string
    taskId: string
    author: {
        id: string
        name: string
        email: string
        createdAt: string
    }
    body: string
    createdAt: string
    updatedAt?: string
}

const comments: Comment[] = [
    {
        id: 'c1',
        taskId: 't1',
        author: {
            id: 'm1',
            name: 'Alex Morgan',
            email: 'alex@example.com',
            createdAt: '2026-01-01T00:00:00.000Z',
        },
        body: 'I have started working on the homepage design.',
        createdAt: '2026-12-10T10:00:00.000Z',
    },
    {
        id: 'c2',
        taskId: 't1',
        author: {
            id: 'm2',
            name: 'Sarah Lee',
            email: 'sarah@example.com',
            createdAt: '2026-01-01T00:00:00.000Z',
        },
        body: 'Looking good! Please share the first draft.',
        createdAt: '2026-12-11T11:00:00.000Z',
    },
]

export const findCommentsByTaskID = async (taskId: string) => {
    return comments.filter((comment) => comment.taskId === taskId)
}

export const createComment = async (
    taskId: string,
    body: string,
) => {
    const newComment: Comment = {
        id: `c${Date.now()}`,
        taskId,
        author: {
            id: 'm1',
            name: 'Alex Morgan',
            email: 'alex@example.com',
            createdAt: '2026-01-01T00:00:00.000Z',
        },
        body,
        createdAt: new Date().toISOString(),
    }

    comments.push(newComment)

    return newComment
}

export const updateCommentByID = async (
    commentId: string,
    body: string,
) => {
    const commentIndex = comments.findIndex(
        (comment) => comment.id === commentId,
    )

    if (commentIndex === -1) {
        return undefined
    }

    const existingComment = comments[commentIndex]

    if (!existingComment) {
        return undefined
    }

    const updatedComment: Comment = {
        ...existingComment,
        body,
        updatedAt: new Date().toISOString(),
    }

    comments[commentIndex] = updatedComment

    return updatedComment
}

export const deleteCommentByID = async (commentId: string) => {
    const commentIndex = comments.findIndex(
        (comment) => comment.id === commentId,
    )

    if (commentIndex === -1) {
        return undefined
    }

    const deletedComment = comments.splice(commentIndex, 1)

    return deletedComment[0]
}