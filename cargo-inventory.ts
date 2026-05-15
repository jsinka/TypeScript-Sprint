function getFirstItem<Type>(arr: Array<Type>): Type {
    if (arr.length !== 0) {
        return arr[0];
    }
    else {
        return undefined as Type;
    }
}