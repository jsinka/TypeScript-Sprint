function getFirstItem<Type>(arr: Type[]): Type | undefined{
    if (arr.length !== 0) {
        return arr[0];
    }
}